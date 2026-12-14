import os, boto3, json

ses = boto3.client("ses", region_name=os.getenv("AWS_REGION", "us-east-1"))
FROM = os.environ.get("SES_FROM_EMAIL", "no-reply@example.com")

def handler(event, context):
    # event: { "to": "...", "subject": "...", "html": "<p>..</p>" }
    body = event if isinstance(event, dict) else json.loads(event or "{}")
    to = body.get("to")
    subject = body.get("subject", "Wellspring Notification")
    html = body.get("html", "<p>Hello from Wellspring</p>")
    if not to:
        return {"statusCode": 400, "body": "Missing 'to'"}
    ses.send_email(
        Source=FROM,
        Destination={"ToAddresses": [to]},
        Message={
            "Subject": {"Data": subject},
            "Body": {"Html": {"Data": html}}
        }
    )
    return {"statusCode": 200, "body": "sent"}
