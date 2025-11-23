// @ts-nocheck
import { DeleteObjectCommand, GetObjectCommand, HeadObjectCommand, ListObjectsV2Command, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-providers";
import { getValueFromStorage, setValueInStorage, StorageKeys } from "../storage/StorageUtils";

const myCredentials = fromCognitoIdentityPool({
    identityPoolId: "us-east-1:58d37194-6321-4bfa-8810-f3065c1bbb81",
    accountId: "200564405246",
    clientConfig: {
        region: "us-east-1"
    }
});

const client = new S3Client({
    region: "us-east-1",
    credentials: myCredentials
});

export const S3BaseUrl = "https://fixture-db-files.s3.amazonaws.com/"

export const UploadFiles = async (name, file) => {
    name = name + "-" + Date.now()
    const command = new PutObjectCommand({
        Bucket: "fixture-db-files",
        Key: name,
        Body: file,
        ACL: "public-read"
    });

    try {
        await client.send(command);

        return name;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const DeleteFile = async (name) => {
    const command = new DeleteObjectCommand({
        Bucket: "fixture-db-files",
        Key: name
    });

    try {
        const response = await client.send(command);
        return name;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const ListImageFiles = async (projectId) => {
    const command = new ListObjectsV2Command({
        Bucket: "fixture-db-files",
        Prefix: projectId + "/",
        MaxKeys: 10
    });

    try {
        let response = await client.send(command);
        const fileNames = (response.Contents ?? []).map(item => { 
            return item.Key 
        })

        const storedImages = JSON.parse(getValueFromStorage(StorageKeys.images, "{}"));

        storedImages[projectId] = fileNames;

        setValueInStorage(StorageKeys.images, JSON.stringify(storedImages));
        
        return fileNames
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const DeleteFolder = async (prefix) => {
    const normalizedPrefix = prefix && !prefix.endsWith("/") ? `${prefix}/` : prefix;
    let continuationToken = undefined;
    let keysToDelete = [];

    try {
        do {
            const listCommand = new ListObjectsV2Command({
                Bucket: "fixture-db-files",
                Prefix: normalizedPrefix,
                ContinuationToken: continuationToken
            });

            const response = await client.send(listCommand);
            const contents = response.Contents ?? [];
            keysToDelete = keysToDelete.concat(contents.map(item => item.Key));
            continuationToken = response.IsTruncated ? response.NextContinuationToken : undefined;
        } while (continuationToken);

        await Promise.all(
            keysToDelete
                .filter((key): key is string => Boolean(key))
                .map((key) =>
                    client.send(
                        new DeleteObjectCommand({
                            Bucket: "fixture-db-files",
                            Key: key
                        })
                    )
                )
        );

        return keysToDelete.length;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const ListBucketContents = async (prefix = "") => {
    const normalizedPrefix = prefix && !prefix.endsWith("/") ? `${prefix}/` : prefix;
    const command = new ListObjectsV2Command({
        Bucket: "fixture-db-files",
        Prefix: normalizedPrefix,
        Delimiter: "/"
    });

    try {
        const response = await client.send(command);
        const folders = (response.CommonPrefixes ?? [])
            .map(item => item.Prefix)
            .filter((value) => Boolean(value));

        const files = (response.Contents ?? [])
            .filter(item => (item.Key ?? "") !== normalizedPrefix)
            .map(item => ({
                key: item.Key,
                size: item.Size ?? 0,
                lastModified: item.LastModified ? item.LastModified.toISOString() : null
            }));

        return {
            folders,
            files
        };
    } catch (err) {
        console.error(err);
        throw err;
    }
};
