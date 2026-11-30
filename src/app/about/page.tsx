import type { Metadata } from "next";
import Link from "next/link";
import { ThemeDot } from "@/components/ThemeDot";
import { FAQ, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "소개·자주 묻는 질문",
  description: "유니꿀로가 어떤 서비스인지, 가격 정보를 어디서 가져오는지, 디스코드·텔레그램 정보를 어떻게 다루는지 정리했어요.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <main className="wrap">
      <header className="top">
        <div className="who">
          <Link href="/">← {SITE.name}</Link>
        </div>
        <ThemeDot />
      </header>

      <section className="body">
        <h1 className="title">유니꿀로 소개</h1>
        <p>
          유니꿀로는 갖고 싶은 유니클로 상품이 할인을 시작하면 디스코드나 텔레그램으로 알려 주는 무료 서비스예요. 매주 금요일 아침에는 그 주에 할인하는
          상품만 골라 할인율 순으로 모아 보여 줘요.
        </p>
      </section>

      <section className="sec">
        <h2 className="label">자주 묻는 질문</h2>
        <dl className="body qa">
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd className="sub">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="sec">
        <h2 className="label">가격 정보 출처</h2>
        <ul className="body list">
          <li>상품 이름, 가격, 할인 표시는 유니클로 공식 온라인 스토어(uniqlo.com/kr)에 공개된 정보를 하루 몇 번 확인해 가져와요.</li>
          <li>상품 사진과 설명은 유니클로의 저작물이라 옮겨 보여 주지 않아요. 상품을 누르면 유니클로 공식 페이지로 이동해요.</li>
          <li>가격은 확인한 시점 기준이라 매장 가격, 쿠폰, 실제 결제 금액과 다를 수 있어요.</li>
        </ul>
      </section>

      <section className="sec" id="privacy">
        <h2 className="label">개인정보</h2>
        <ul className="body list">
          <li>
            웹사이트에는 회원가입, 로그인, 광고 쿠키가 없어요. 방문 수는 쿠키 없는 Vercel Web Analytics로 개인을 알아볼 수 없게 집계해요.
          </li>
          <li>
            봇을 쓰면 알림을 보내는 데 꼭 필요한 정보만 저장해요: 디스코드 사용자 ID 또는 텔레그램 대화 ID, 저장한 상품의 번호·이름·가격, 마지막으로 알린
            가격, 금요일 알림을 받을지 여부. 이름, 연락처, 대화 내용은 저장하지 않아요.
          </li>
          <li>저장한 정보는 할인 알림과 금요일 목록을 보내는 데만 쓰고, 다른 곳에 팔거나 넘기지 않아요.</li>
          <li>
            저장한 상품은 봇의 목록에서 언제든 지울 수 있고, 지우면 바로 삭제돼요. 텔레그램은 금요일 알림도 끌 수 있어요. 모든 기록을 지우고 싶으면 아래
            문의처로 디스코드·텔레그램 아이디를 알려 주세요.
          </li>
          <li>
            서비스 운영을 위해 Vercel Inc.(호스팅, 미국)와 Neon(데이터베이스, 미국)에 정보가 보관되고, 메시지는 디스코드·텔레그램을 통해 전달돼요. 각
            회사의 정책에 따라 접속 기록이 처리될 수 있어요.
          </li>
          <li>광고는 없어요. 광고를 붙이게 되면 이 페이지에 먼저 알려 드려요.</li>
          <li>
            운영자 공통 방침과 문의처는 <a href="https://reyfarm.app/privacy/">reyfarm.app/privacy</a>에 있어요.
          </li>
        </ul>
      </section>

      <section className="sec" id="notice">
        <h2 className="label">고지</h2>
        <ul className="body list">
          <li>
            유니클로(UNIQLO)는 (주)패스트리테일링의 상표예요. 유니꿀로는 유니클로·패스트리테일링·에프알엘코리아와 제휴하거나 후원받지 않은 개인
            프로젝트이고, 유니클로 공식 서비스가 아니에요.
          </li>
          <li>디스코드(Discord)와 텔레그램(Telegram)은 각 회사의 상표예요.</li>
          <li>이 서비스의 글, 디자인, 코드는 {SITE.copyright}예요.</li>
        </ul>
      </section>

      <footer className="foot">
        <p>
          {SITE.copyright} ·{" "}
          <a href={SITE.creator.url} rel="author">
            Rey.K가 만든 작은 서비스 · reyfarm.app
          </a>
        </p>
      </footer>
    </main>
  );
}
