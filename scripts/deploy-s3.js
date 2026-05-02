@echo off
echo Uploading to dm-tool bucket...
aws s3 sync ./build s3://dm-tool --delete --region us-west-2
echo Upload complete!
echo Your website: https://dm-tool.s3-website-us-west-2.amazonaws.com
pause
