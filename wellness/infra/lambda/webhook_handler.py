import json, os, boto3

firehose = boto3.client("firehose", region_name=os.getenv("AWS_REGION","us-east-1"))

def handler(event, context):
    # Accepts JSON, forwards to Firehose delivery stream (analytics pipeline)
    stream = os.getenv("FIREHOSE_STREAM","wellspring-analytics-dev")
    body = event.get("body")
    if isinstance(body, (dict, list)):
        data = json.dumps(body)
    else:
        data = body or "{}"
    firehose.put_record(DeliveryStreamName=stream, Record={"Data": (data + "\n").encode()})
    return {"statusCode": 200, "body": "ok"}
