import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

export const maxDuration = 300; // 5 minutes max duration for serverless in Vercel, ignored in local but good to have

type Credentials = { cloud_name: string; api_key: string; api_secret: string };
type SearchResource = { public_id: string; resource_type?: string; secure_url: string };
type SearchResult = { resources: SearchResource[]; next_cursor?: string };

// The SDK's types omit it, but Search#execute accepts per-call options (credentials included).
type SearchWithOptions = { execute(options: Credentials): Promise<SearchResult> };

// The SDK rejects with either an Error or a plain { error: { message } } object.
function errorMessage(err: unknown): string | undefined {
  if (err instanceof Error) return err.message;
  const e = err as { message?: string; error?: { message?: string } } | null;
  return e?.message ?? e?.error?.message;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      sourceCloudName,
      sourceApiKey,
      sourceApiSecret,
      targetCloudName,
      targetApiKey,
      targetApiSecret,
      folderPath,
    } = body;

    // Validate inputs
    if (!sourceCloudName || !sourceApiKey || !sourceApiSecret || !targetCloudName || !targetApiKey || !targetApiSecret || !folderPath) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    // Credentials are passed with every call instead of through cloudinary.config(),
    // which is process-wide and would leak between concurrent requests.
    const source: Credentials = { cloud_name: sourceCloudName, api_key: sourceApiKey, api_secret: sourceApiSecret };
    const target: Credentials = { cloud_name: targetCloudName, api_key: targetApiKey, api_secret: targetApiSecret };

    // 1. Fetch assets from Source Account
    let allResources: SearchResource[] = [];
    let nextCursor: string | undefined;

    // Remove trailing slashes and Cloudinary dashboard UI path prefixes
    let cleanFolder = folderPath.trim().replace(/\/$/, "");
    cleanFolder = cleanFolder.replace(/^.*media_library\/folders\//, "");

    const searchExp = `folder:"${cleanFolder}" OR folder:"${cleanFolder}/*"`;

    do {
      const searchRequest = cloudinary.search
        .expression(searchExp)
        .sort_by('public_id', 'asc')
        .max_results(500);

      if (nextCursor) {
        searchRequest.next_cursor(nextCursor);
      }

      const result = await (searchRequest as unknown as SearchWithOptions).execute(source);
      allResources = allResources.concat(result.resources);
      nextCursor = result.next_cursor;
    } while (nextCursor);

    if (allResources.length === 0) {
      return NextResponse.json({ error: 'No resources found in the specified source folder.' }, { status: 404 });
    }

    // 2. Upload to Target Account
    let transferredCount = 0;

    // Process in batches of 10 to avoid overwhelming the network/API
    const BATCH_SIZE = 10;
    for (let i = 0; i < allResources.length; i += BATCH_SIZE) {
      const batch = allResources.slice(i, i + BATCH_SIZE);

      await Promise.all(batch.map(async (resource) => {
        try {
          let targetPublicId = resource.public_id;

          // Enforce generating the exact folder hierarchy using the 'public_id' slash notation (Fixed Folders mode)
          // This guarantees the folder visually appears in Media Library -> Home -> <cleanFolder>
          if (!targetPublicId.startsWith(cleanFolder)) {
             // If public_id was completely separated from the folder (Asset Folders mode)
             targetPublicId = `${cleanFolder}/${targetPublicId}`;
          }

          // Cloudinary secure_url can be directly uploaded
          await cloudinary.uploader.upload(resource.secure_url, {
            ...target,
            public_id: targetPublicId,
            resource_type: (resource.resource_type || 'auto') as 'image' | 'video' | 'raw' | 'auto',
            overwrite: true,
            // Also set the modern asset_folder property just in case their account exclusively uses it
            asset_folder: cleanFolder,
          });
          transferredCount++;
        } catch (uploadError) {
          console.error(`Failed to upload ${resource.public_id}:`, errorMessage(uploadError));
        }
      }));
    }

    return NextResponse.json({ success: true, transferredCount });
  } catch (error) {
    console.error('Transfer API Error:', error);
    const message = errorMessage(error) || 'An error occurred during transfer.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
