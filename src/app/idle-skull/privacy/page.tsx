import type { Metadata } from "next";
import Link from "next/link";
import { Guide, Section, email, retention } from "../Guide";

const title = "개인정보 처리방침";
const intro = "주식회사 도약민은 방치 뼈다귀에서 어떤 개인정보를 왜 사용하며, 언제 삭제하고, 어떻게 권리를 행사할 수 있는지 안내합니다.";
export const metadata: Metadata = {
  title: "방치 뼈다귀 " + title + " | 도약민", description: intro,
  alternates: { canonical: "/idle-skull/privacy" },
};

const purposes = [
  ["iPhone에서 Apple로 로그인", "선택한 Apple 계정의 인증 정보를 검증하고 사용자 식별자를 해시한 값으로 게임 기록을 연결하거나 복구합니다. 연결한 계정을 게임 안에서 삭제할 때는 재인증 코드와 토큰을 Apple 로그인 권한 철회에 사용하고 게임 저장 데이터에 남기지 않습니다."],
  ["iPhone에서의 구입과 Game Center", "구입을 확인하고 지급·복원·환불을 처리하기 위해 App Store가 서명한 거래 정보와 게임 계정에 연결된 구매 식별자를 이용합니다. Game Center 기록 전송에 동의하면 달성 업적과 최고 공격력을 현재 Game Center 프로필로 전송합니다. 전송을 끄면 이후 기록 전송이 중단됩니다."],
  ["선택적 게임 이용 분석", "성인이 게임 이용 분석에 동의한 경우 앱 인스턴스 식별자, 기기 정보, 실행·진행 및 구매 이벤트를 Firebase Analytics로 전송해 이용 통계를 분석합니다. 동의하지 않아도 플레이할 수 있으며 설정의 계정 메뉴에서 변경할 수 있습니다."],
  ["게임 접속과 저장", "게임·설치 식별자, 닉네임, 프로필, 장비와 재화, 성장·전투·보상 기록 및 처리 시각을 이용해 계정을 구분하고 진행 상황을 저장합니다."],
  ["선택한 Google 계정 연결", "로그인 토큰으로 본인을 확인하고 Google 계정 식별자의 해시값으로 연결 및 복구를 처리합니다. 연결하지 않아도 게스트로 플레이할 수 있지만 기기를 바꾸거나 앱을 지우면 복구가 어려울 수 있습니다."],
  ["채팅 연령 확인", "전체·클랜 채팅은 만 14세 이상만 이용할 수 있습니다. 입력한 생년월일은 기기에서 연령을 계산할 때만 사용합니다. 서버에는 생년월일을 보내지 않고 계정별 채팅 가능 연령 해당 여부만 저장합니다. 입력을 거부해도 채팅 외 기능을 이용할 수 있습니다. 연령 정보가 잘못된 경우 고객지원으로 정정을 요청해 주세요."],
  ["다른 이용자와의 플레이", "순위, 클랜 참여 내역, 대전 결과와 재생 기록, 채팅 및 작성 시각을 처리합니다. 닉네임과 공개 프로필은 다른 이용자에게 보이며 전체 채팅은 참여자에게, 클랜 채팅은 해당 클랜원에게 표시됩니다."],
  ["신고와 부정 이용 대응", "신고자와 대상 계정의 식별자, 신고한 메시지와 사유, 접속 시각 및 IP 등 요청 기록을 이용해 신고를 검토하고 서비스 오용을 방지합니다."],
  ["구매와 고객 지원", "구매 시 상품 ID, 주문 번호, 구매 토큰, 검증 결과와 지급 내역을 처리합니다. 문의 시 회신 이메일과 이용자가 보낸 게임 ID, 내용 및 첨부 자료를 사용합니다."],
];

export default function Privacy() {
  return (
    <Guide title={title} intro={intro}>
      <Section title="이용하는 정보와 목적">
        {purposes.map(([name, text]) => <div key={name}><h3 className="font-bold text-slate-950">{name}</h3><p>{text}</p></div>)}
        <p>게임 이용에 GPS 위치를 요구하지 않습니다. 기기 알림은 휴대폰 설정에서 끌 수 있습니다.</p>
      </Section>
      <Section title="보관과 파기">
        <p>계정과 게임 진행 정보는 계정 삭제 시까지 보관합니다. 로그인 토큰은 인증에만 사용합니다. 목적을 달성한 정보는 복구하기 어려운 방법으로 삭제하며, 법령에 따라 보존하는 기록은 분리해 관리합니다.</p>
        <p>일반 문의와 신고는 처리 종결 후 90일, 접속 로그와 백업은 최대 30일 보관합니다. 삭제한 계정은 백업을 복구할 때 다시 활성화되지 않도록 관리합니다.</p>
        <p>{retention}</p>
      </Section>
      <Section title="서비스 운영과 국외 처리">
        <p>Google LLC의 Google Cloud와 Firebase를 이용해 게임 서버를 운영하고 진행 정보를 저장합니다. 게임 접속과 저장 시 계정 식별자, 진행 및 소셜 활동 기록이 HTTPS를 통해 싱가포르 서버로 전송됩니다. Android의 계정 연결과 결제에는 Google 계정과 Google Play를, iPhone에서는 Apple로 로그인과 App Store를 이용합니다.</p>
        <p>Apple 서비스의 개인정보 처리에 관한 내용은 <a className="underline" href="https://www.apple.com/kr/legal/privacy/">Apple 개인정보 처리방침</a>을 참고해 주세요.</p>
        <p>관련 문의는 아래 이메일 또는 <a className="underline" href="https://firebase.google.com/support/privacy">Firebase 개인정보 보호 지원</a>을 이용해 주세요. 국외 처리에 관한 문의와 처리 정지를 요청할 수 있으며 서버 저장이 중단되면 온라인 기능 이용이 제한될 수 있습니다.</p>
      </Section>
      <Section title="내 정보에 관한 권리">
        <p>이용자 또는 법정대리인을 포함한 정당한 대리인은 개인정보 열람, 정정, 삭제, 처리 정지 및 동의 철회를 요청할 수 있습니다. 본인 또는 대리 권한을 확인한 뒤 처리 결과를 안내합니다.</p>
        <Link className="inline-block font-bold underline underline-offset-4" href="/idle-skull/delete-account">게임 계정 및 데이터 삭제 요청하기 →</Link>
      </Section>
      <Section title="보호 조치와 문의">
        <p>회사는 전송 구간을 암호화하고 서버 접근 권한을 제한합니다. 개인정보 보호책임자는 정민영 대표입니다. 개인정보 관련 문의나 피해 신고는 <a className="underline" href={"mailto:" + email}>{email}</a>으로 보내 주세요.</p>
        <p>개인정보침해 신고센터 118 · 개인정보분쟁조정위원회 1833-6972</p>
        <p>이 방침을 변경할 때는 변경 내용과 적용 시점을 홈페이지를 통해 안내합니다.</p>
      </Section>
    </Guide>
  );
}
