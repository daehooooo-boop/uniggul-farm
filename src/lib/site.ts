export const SITE = {
  name: "유니꿀로",
  nameEn: "Uniggul",
  tagline: "유니클로 할인 알림",
  description:
    "갖고 싶은 유니클로 상품을 저장해 두면 할인이 시작될 때 디스코드나 텔레그램으로 바로 알려 줘요. 매주 금요일 아침에는 그 주 할인 상품만 할인율 순으로 모아 보여 줘요.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://uniggul.reyfarm.app",
  keywords: ["유니클로 할인", "유니클로 할인 알림", "유니클로 가격인하", "유니클로 기간한정", "유니클로 세일", "유니클로 이번 주 할인", "유니클로 가격 알림"],
  creator: { name: "Rey.K", fullName: "김대호", url: "https://reyfarm.app" },
  copyright: "© 2026 Rey.K",
} as const;

/**
 * 상품 사진은 유니클로의 저작물이라 허락 없이 보여 주지 않는다(웹·디스코드 모두).
 * 허락을 받으면 true로 바꾸면 된다. 상품명·가격 같은 사실 정보와 공식 상품 링크는 그대로 둔다.
 */
export const FEATURES = { productImages: false } as const;

export const FAQ = [
  {
    q: "어떻게 쓰나요?",
    a: "디스코드나 텔레그램에서 유니꿀로 봇에게 유니클로 상품 링크나 상품번호 6자리를 보내면 저장돼요. 그 상품이 할인을 시작하거나 가격이 더 내려가면 바로 메시지로 알려 줘요.",
  },
  {
    q: "이번 주 할인 목록은 언제 바뀌나요?",
    a: "매주 금요일 오전 9시(한국 시간)에 유니클로 공식 온라인 스토어에서 가격인하·기간한정가격 상품을 모아 할인율 순으로 새로 정리해요.",
  },
  {
    q: "몇 개까지 저장할 수 있나요?",
    a: "한 사람당 30개까지요. 봇의 목록에서 언제든 지울 수 있어요.",
  },
  {
    q: "가격이 매장과 다를 수 있나요?",
    a: "네. 가격은 유니클로 공식 온라인 스토어 기준이라 매장 가격, 쿠폰, 실제 결제 금액과 다를 수 있어요. 구매 전에 유니클로에서 꼭 확인해 주세요.",
  },
  {
    q: "유니클로 공식 서비스인가요?",
    a: "아니요. Rey.K가 만든 무료 개인 프로젝트이고 유니클로·패스트리테일링과 제휴하거나 후원받지 않아요.",
  },
] as const;

export const ldScript = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
