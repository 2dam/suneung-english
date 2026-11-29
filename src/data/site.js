import { encodeListen } from '../lib/listenCode.js'

// 실제 서비스 주소. PDF를 로컬(localhost)에서 만들어도 QR은 이 주소를 가리켜야 한다.
export const SITE_URL = 'https://suneung.ichapterwise.com'

/** 듣기 주소. 듣기 QR이 가리키며, 열면 담긴 문항들의 듣기가 차례로 재생된다. */
export const listenUrl = (questionIds) => `${SITE_URL}/?listen=${encodeListen(questionIds)}`
