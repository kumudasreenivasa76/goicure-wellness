import os, boto3, json, uuid

s3 = boto3.client("s3", region_name=os.getenv("AWS_REGION","us-east-1"))
BUCKET = os.environ.get("AWS_S3_BUCKET")

def handler(event, context):
    # Generates a presigned POST for direct browser upload
    body = event if isinstance(event, dict) else json.loads(event or "{}")
    key_prefix = body.get("prefix","uploads")
    key = f"{key_prefix}/{uuid.uuid4()}"
    fields = {"acl": "private"}
    conditions = [{"acl": "private"}]
    presigned = s3.generate_presigned_post(
        BUCKET, key, Fields=fields, Conditions=conditions, ExpiresIn=3600
    )
    return {"statusCode": 200, "body": json.dumps({"key": key, "presigned": presigned})}
