import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://adivasi-connect-placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhYnN0cmFjdFRva2VuIjoiYWRpdmFzaV8yMDI2X2tleSJ9';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

export async function uploadToSupabaseBucket(
  bucketName: string,
  filePath: string,
  fileData: Blob | Buffer | File,
  contentType: string
): Promise<{ url: string | null; error: Error | null }> {
  try {
    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(filePath, fileData, {
        contentType,
        upsert: true,
      });

    if (error) {
      console.warn('Supabase storage upload fallback:', error.message);
      return { url: null, error };
    }

    const { data: publicUrlData } = supabase.storage.from(bucketName).getPublicUrl(filePath);
    return { url: publicUrlData.publicUrl, error: null };
  } catch (err: any) {
    console.warn('Supabase storage exception:', err);
    return { url: null, error: err };
  }
}
