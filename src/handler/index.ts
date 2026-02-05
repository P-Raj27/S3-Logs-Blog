import { Context, APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';

export const handler = async (event: any, context: Context): Promise<any> => {
    console.log("Hello from Lambda!");
    
    return {
        statusCode: 200,
        body: JSON.stringify({
            message: "Hello World",
            id: context.awsRequestId
        }),
    };
};