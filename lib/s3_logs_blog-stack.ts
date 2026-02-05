import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import * as logs from 'aws-cdk-lib/aws-logs';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as iam from 'aws-cdk-lib/aws-iam';
import path from 'path';

export class S3LogsBlogStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const functionName = 'LogDeliveryFunction';

    // 1. Create the Log Group explicitly
    // This MUST follow the naming convention /aws/lambda/<function-name>
    const logGroup = new logs.CfnLogGroup(this, 'LambdaLogGroupDelivery', {
      logGroupName: `/aws/lambda/${functionName}`,
      logGroupClass: 'DELIVERY', 
    });

    const logGroupInterface = logs.LogGroup.fromLogGroupName(
      this, 
      'L2LogGroupBridge', 
      logGroup.logGroupName!
    );

    const logsToS3Role = new iam.Role(this, 'LogsToS3BroadRole', {
      assumedBy: new iam.ServicePrincipal('logs.amazonaws.com'),
      description: 'Broad role for CloudWatch Logs to access S3',
    });

    // Attach the Managed Policy for Full S3 Access
    logsToS3Role.addManagedPolicy(
      iam.ManagedPolicy.fromAwsManagedPolicyName('AmazonS3FullAccess')
    );

    // 2. Create the Lambda Function
    const myLambda = new NodejsFunction(this, 'MyLambda', {
      functionName: functionName,
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'handler',
      // Use 'entry' for the specific file path, NOT 'code'
      entry: 'src/handler/index.ts',
      logGroup: logGroupInterface,
      loggingFormat: lambda.LoggingFormat.JSON,
    });

    const s3Bucket = new s3.Bucket(this, 'MyS3Bucket', {
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    const subscriptionFilter = new logs.CfnSubscriptionFilter(
      this,
      'LogsToS3Bucket',
      {
        logGroupName: logGroup.logGroupName!,
        filterPattern: '',
        destinationArn: s3Bucket.bucketArn,
        roleArn: logsToS3Role.roleArn,
      },
    );


  }
}