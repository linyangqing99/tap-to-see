import { TwitterApi } from 'twitter-api-v2'

export function getTwitterClient(accessToken?: string, accessSecret?: string) {
  if (accessToken && accessSecret) {
    // 用户认证的客户端
    return new TwitterApi({
      appKey: process.env.TWITTER_API_KEY!,
      appSecret: process.env.TWITTER_API_SECRET!,
      accessToken,
      accessSecret,
    })
  }

  // OAuth 2.0 客户端
  return new TwitterApi({
    clientId: process.env.TWITTER_CLIENT_ID!,
    clientSecret: process.env.TWITTER_CLIENT_SECRET!,
  })
}

export function getBearerClient() {
  return new TwitterApi(process.env.TWITTER_BEARER_TOKEN!)
}
