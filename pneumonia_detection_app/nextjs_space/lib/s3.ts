
import { PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { createS3Client, getBucketConfig } from "./aws-config";

const s3Client = createS3Client();
const { bucketName, folderPrefix } = getBucketConfig();

export async function uploadFile(buffer: Buffer, fileName: string): Promise<string> {
  const key = `${folderPrefix}uploads/${Date.now()}-${fileName}`;
  
  await s3Client.send(new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    Body: buffer,
    ContentType: 'image/jpeg'
  }));
  
  return key;
}

export async function downloadFile(key: string): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: key
  });
  
  return await getSignedUrl(s3Client, command, { expiresIn: 3600 });
}

export async function deleteFile(key: string): Promise<void> {
  await s3Client.send(new DeleteObjectCommand({
    Bucket: bucketName,
    Key: key
  }));
}

export async function renameFile(oldKey: string, newKey: string): Promise<string> {
  // First get the object
  const getCommand = new GetObjectCommand({
    Bucket: bucketName,
    Key: oldKey
  });
  
  const obj = await s3Client.send(getCommand);
  
  // Copy to new location
  const putCommand = new PutObjectCommand({
    Bucket: bucketName,
    Key: newKey,
    Body: obj.Body as any,
    ContentType: obj.ContentType
  });
  
  await s3Client.send(putCommand);
  
  // Delete old object
  await deleteFile(oldKey);
  
  return newKey;
}
