import type { Metadata } from "next";
import { Guide, Section, email, retention } from "../Guide";

const title = "계정 및 게임 데이터 삭제 요청";
const intro = "주식회사 도약민에 방치 뼈다귀 계정 삭제를 요청할 수 있습니다. 게임을 지웠거나 휴대폰을 바꾼 경우에도 이메일로 신청할 수 있습니다.";
export const metadata: Metadata = {
  title: "방치 뼈다귀 " + title + " | 도약민", description: intro,
  alternates: { canonical: "/idle-skull/delete-account" },
};

export default function DeleteAccount() {
  const subject = encodeURIComponent("방치 뼈다귀 계정 삭제 요청");
  const body = encodeURIComponent("방치 뼈다귀 계정과 관련 데이터의 삭제를 요청합니다.\n닉네임 또는 게임 ID(알고 있는 경우) ");
  return (
    <Guide title={title} intro={intro}>
      <Section title="이메일로 신청하기">
        <p>아래 버튼을 누르고 닉네임이나 게임 ID를 적은 후 메일을 보내 주세요. 둘 다 모르면 그 사실을 알려 주세요. 메일 작성 화면을 여는 것만으로는 접수되지 않습니다.</p>
        <a className="inline-block rounded-xl bg-[#171c26] px-5 py-3 font-bold text-white" href={"mailto:" + email + "?subject=" + subject + "&body=" + body}>삭제 요청 메일 작성하기</a>
        <p>버튼이 작동하지 않으면 <strong>{email}</strong>으로 ‘방치 뼈다귀 계정 삭제 요청’이라는 제목으로 보내 주세요.</p>
        <p>비밀번호, 인증 코드, 신분증 사본, 카드 정보는 보내지 마세요.</p>
      </Section>
      <Section title="게임에서 신청하기">
        <p>프로필 → 설정 → 개인정보 → 계정 삭제 요청 메일 작성 순서로 누른 뒤 메일 앱에서 전송해 주세요.</p>
      </Section>
      <Section title="신청 후 달라지는 점">
        <p>계정 소유 여부를 확인한 뒤 게임 계정, Google 연결 정보, 프로필, 진행도, 장비 및 재화 등 보유 기록을 삭제하고 이메일로 결과를 안내합니다. 계정을 확인하기 어려운 경우 추가 확인을 요청할 수 있습니다.</p>
        <p>삭제된 게임 기록은 복구할 수 없습니다. Google 계정 자체는 유지됩니다. 게임 삭제나 계정 삭제로 결제가 자동 환불되지는 않습니다.</p>
        <p>일반 문의와 신고 기록은 종결 후 90일, 접속 로그와 백업은 최대 30일 보관한 뒤 삭제합니다.</p>
        <p>{retention}</p>
      </Section>
    </Guide>
  );
}
