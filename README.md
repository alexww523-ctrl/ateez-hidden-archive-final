# ATEEZ Hidden Archive Demo V9

## 특징
- Netlify Blobs 사용 안 함: 이전 HTTP 500 오류 회피
- GitHub repo로 Netlify 배포 가능
- `/qr?code=ATZ-DEMO-200`에서 QR 생성
- QR 스캔 → `/redeem?code=...` → Register → 카운트 +1 → 영상 재생
- 같은 코드는 1회만 카운트
- 코드 숫자를 바꾸면 카운트가 올라감
- 카우보이 무드 UI 적용

## Netlify 설정
- Base directory: 비워두기
- Build command: `npm run build`
- Publish directory: `.`
- Functions directory: `netlify/functions`

## 테스트
- `/debug.html`에서 함수 연결 확인
- `/qr?code=ATZ-DEMO-200`
- `/qr?code=ATZ-DEMO-201`
- `/qr?code=ATZ-DEMO-202`

## 주의
이 버전은 데모용으로 Netlify Function의 `/tmp` 저장소를 사용합니다. Netlify Blobs 설정이 필요 없어서 바로 작동하지만, 서버리스 함수가 cold start되거나 인스턴스가 바뀌면 카운트가 리셋될 수 있습니다.
실제 운영에서는 Supabase/Firebase/Netlify Blobs 환경변수 설정 방식으로 영구 DB를 연결해야 합니다.
