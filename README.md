# 링크나무

내 모든 링크를 한 페이지에 모아 하나의 URL로 공유하는 서비스입니다.

## 실행

```bash
npm install
cp .env.example .env.local   # MONGODB_URI 입력
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 수정할 곳

- 프로필·링크: `src/data/profile.ts`
- 프로필 사진: `public/`에 넣고 `profile.image` 경로 변경

## 클릭 수 집계

카드를 누르면 `/go/[id]`가 MongoDB `clicks` 컬렉션의 `count`를 1 늘리고 실제 링크로 이동시킵니다.
`MONGODB_URI`가 없으면 이동만 되고 집계는 되지 않습니다.
