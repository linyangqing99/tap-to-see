import { NextRequest, NextResponse } from 'next/server'
import { TwitterApi } from 'twitter-api-v2'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const code = searchParams.get('code')
    const state = searchParams.get('state')

    const codeVerifier = request.cookies.get('twitter_code_verifier')?.value
    const savedState = request.cookies.get('twitter_state')?.value

    console.log('回调参数:', {
      hasCode: !!code,
      hasState: !!state,
      hasCodeVerifier: !!codeVerifier,
      hasSavedState: !!savedState,
      stateMatch: state === savedState
    })

    if (!code || !codeVerifier) {
      console.error('缺少必要参数')
      return NextResponse.redirect(
        `${process.env.NEXTAUTH_URL}?error=invalid_callback`
      )
    }

    if (!state || !savedState || state !== savedState) {
      console.error('State 验证失败')
      return NextResponse.redirect(
        `${process.env.NEXTAUTH_URL}?error=invalid_callback`
      )
    }

    const client = new TwitterApi({
      clientId: process.env.TWITTER_CLIENT_ID!,
      clientSecret: process.env.TWITTER_CLIENT_SECRET!,
    })

    const callbackUrl = `${process.env.NEXTAUTH_URL}/api/auth/twitter/callback`

    console.log('尝试登录 Twitter...', { callbackUrl })

    let loginResult
    try {
      loginResult = await client.loginWithOAuth2({
        code,
        codeVerifier,
        redirectUri: callbackUrl,
      })
    } catch (loginError: any) {
      console.error('loginWithOAuth2 详细错误:', {
        message: loginError.message,
        data: loginError.data,
        code: loginError.code,
        type: loginError.type,
        error: loginError.error,
        rateLimitError: loginError.rateLimitError,
      })
      throw loginError
    }

    const { client: loggedClient, accessToken, refreshToken } = loginResult

    console.log('Twitter 登录成功')

    // 获取用户信息
    const { data: userObject } = await loggedClient.v2.me()
    console.log('获取用户信息成功:', userObject.username)

    // 存储 token（实际应用中应该存储到数据库）
    const response = NextResponse.redirect(process.env.NEXTAUTH_URL!)
    response.cookies.set('twitter_access_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30, // 30 天
    })
    if (refreshToken) {
      response.cookies.set('twitter_refresh_token', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 30,
      })
    }
    response.cookies.set('twitter_user', JSON.stringify(userObject), {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30,
    })

    // 清除临时 cookie
    response.cookies.delete('twitter_code_verifier')
    response.cookies.delete('twitter_state')

    return response
  } catch (error) {
    console.error('Twitter 回调错误:', error)
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}?error=callback_failed`
    )
  }
}
