"use client";

import { RevealSection } from "@/components/RevealSection";
import { SITE_LINKS } from "@/config/siteLinks";

/**
 * 教室アクセス・お問い合わせ（公式LINE / 電話 / メール）・講師募集案内セクション。
 * スマホでもワンタップで LINE 相談・電話発信・Googleマップ起動ができる導線を整備。
 */
export default function AccessContactSection() {
  return (
    <RevealSection id="keio-access" className="keio-lp-section">
      <div className="keio-section-head">
        <span className="keio-section-eyebrow">ACCESS &amp; CONTACT</span>
        <h2 className="keio-lp-section-title">教室アクセス・お問い合わせ</h2>
        <p className="keio-section-lead">
          体験授業・学習相談・送迎車のルート確認・季節講習のお問い合わせは、公式LINE・お電話・メールからいつでもお気軽にご連絡ください。
        </p>
      </div>

      <div className="keio-access-grid">
        {/* 左：教室情報カード */}
        <div className="keio-access-info-card">
          <h3 className="keio-access-card-title">
            理系・文系総合進学塾 慶桜学院
          </h3>
          <dl className="keio-access-dl">
            <div className="keio-access-row">
              <dt>所在地</dt>
              <dd>{SITE_LINKS.address}</dd>
            </div>
            <div className="keio-access-row">
              <dt>電話番号</dt>
              <dd>
                <a href={SITE_LINKS.phoneHref} className="keio-access-link">
                  {SITE_LINKS.phoneDisplay}
                </a>
                （受付 {SITE_LINKS.phoneHoursDisplay}）
              </dd>
            </div>
            <div className="keio-access-row">
              <dt>開校曜日</dt>
              <dd>{SITE_LINKS.openDaysDisplay}</dd>
            </div>
            <div className="keio-access-row">
              <dt>電話受付時間</dt>
              <dd>
                {SITE_LINKS.openDaysDisplay} {SITE_LINKS.phoneHoursDisplay}
              </dd>
            </div>
            <div className="keio-access-row">
              <dt>メール</dt>
              <dd>
                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="keio-access-link"
                >
                  {SITE_LINKS.email}
                </a>
              </dd>
            </div>
            <div className="keio-access-row">
              <dt>認証・加盟</dt>
              <dd>
                {SITE_LINKS.certificationLabel}（認証番号：
                {SITE_LINKS.certificationNumber}）
              </dd>
            </div>
            <div className="keio-access-row">
              <dt>通塾支援</dt>
              <dd>無料送迎車運行／自習室毎日開放／iPad無料貸出</dd>
            </div>
          </dl>

          <div className="keio-access-map-embed">
            <iframe
              src={SITE_LINKS.googleMapsEmbedUrl}
              title="理系・文系総合進学塾 慶桜学院（千葉県八街市八街ほ835-25 大平商店 2F）のGoogleマップ"
              className="keio-access-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="keio-access-map-actions">
            <a
              href={SITE_LINKS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="keio-lp-btn keio-lp-btn--secondary keio-access-map-btn"
            >
              Googleマップで教室の場所を開く ↗
            </a>
          </div>
        </div>

        {/* 右：すぐ相談できる3つの窓口 */}
        <div id="keio-contact-channels" className="keio-contact-channels">
          <a
            href={SITE_LINKS.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="keio-contact-channel keio-contact-channel--line"
          >
            <span className="keio-channel-badge">
              おすすめ・年末年始も24時間受付／アプリ・個人情報入力不要
            </span>
            <strong className="keio-channel-title">
              公式 LINE で相談・体験生アカウント発行 ↗
            </strong>
            <span className="keio-channel-desc">
              友だち追加後、<strong>「中2・1月体験希望」「小5・相談」「送迎確認」</strong>など学年＋一言を送るだけで、無料体験・学習相談・無料送迎車のご確認および専用システム（keio-system）の体験生アカウントをご案内します。
            </span>
            <div
              className="keio-channel-step-flow"
              aria-label="LINE相談から体験までの3ステップ"
            >
              <span className="keio-channel-step-item">① LINEで友だち追加</span>
              <span className="keio-channel-step-arrow" aria-hidden="true">
                →
              </span>
              <span className="keio-channel-step-item">
                ②「体験希望」と一言送信
              </span>
              <span className="keio-channel-step-arrow" aria-hidden="true">
                →
              </span>
              <span className="keio-channel-step-item">
                ③ 専用アカウントで相談・日程調整
              </span>
            </div>
            <span className="keio-channel-night-note">
              ※ 面倒な会員登録や個人情報の事前入力、アプリのインストールは不要です（スマホのブラウザで開けます）。夜間・早朝でも24時間いつでも気兼ねなく送信いただけます。営業電話や強引な勧誘は一切ありません。体験当日は学校ワークや直近のテスト答案1冊をご持参いただくだけでOKです。
            </span>
          </a>

          <a
            href={SITE_LINKS.phoneHref}
            className="keio-contact-channel keio-contact-channel--phone"
          >
            <span className="keio-channel-badge">
              お急ぎの方・{SITE_LINKS.openDaysDisplay} {SITE_LINKS.phoneHoursDisplay}
            </span>
            <strong className="keio-channel-title">
              お電話でのお問い合わせ：{SITE_LINKS.phoneDisplay}
            </strong>
            <span className="keio-channel-desc">
              {SITE_LINKS.openDaysDisplay} {SITE_LINKS.phoneHoursDisplay} 受付。スマートフォンからはタップですぐ発信できます。学習状況や送迎車についてもお気軽にご質問ください。
            </span>
            <span className="keio-channel-night-note">
              ※ 授業中や年末年始等でお電話に出られない場合・夜間は、24時間受付の公式LINEより「学年＋一言」をお送りいただければ順次ご案内します。
            </span>
          </a>

          <a
            href={`mailto:${SITE_LINKS.email}`}
            className="keio-contact-channel keio-contact-channel--mail"
          >
            <span className="keio-channel-badge">メールでのお問い合わせ</span>
            <strong className="keio-channel-title">{SITE_LINKS.email}</strong>
            <span className="keio-channel-desc">
              資料のご請求や詳しいご相談内容を文章でお送りいただけます。
            </span>
          </a>
        </div>
      </div>

      {/* 初めての方も迷わない：教室外観・道路沿い看板（実写） */}
      <div className="keio-access-photos">
        <figure className="keio-access-photo-card">
          <img
            src="/images/gallery/exterior-building.webp"
            alt="慶桜学院が入る大平商店（大平のピーナツ・甘納豆）の建物外観。2階が教室です"
            width={960}
            height={720}
            className="keio-gallery-img"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="keio-gallery-cap">
            <strong>教室外観（大平商店 2F）</strong>
            <span>
              1階「大平のピーナツ・甘納豆」の建物2階が慶桜学院の教室です。
            </span>
          </figcaption>
        </figure>

        <figure className="keio-access-photo-card">
          <img
            src="/images/gallery/exterior-signboard.webp"
            alt="道路沿いにある慶桜学院と大平のピーナツの目印看板"
            width={960}
            height={720}
            className="keio-gallery-img"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="keio-gallery-cap">
            <strong>道路沿いの目印看板</strong>
            <span>
              お車・自転車でお越しの際はこちらの看板を目印にしてください（※現在のお問い合わせ電話番号は{" "}
              {SITE_LINKS.phoneDisplay} です）。
            </span>
          </figcaption>
        </figure>
      </div>

      {/* 講師募集コンパクト案内バー */}
      <div className="keio-recruit-bar">
        <div className="keio-recruit-text">
          <span className="keio-recruit-badge">RECRUIT｜講師募集</span>
          <p className="keio-recruit-desc">
            慶桜学院では、子どもたちの「わかった！」と探究心を一緒に育む講師を募集しています（面談 → 書類・適性審査 → 有給模擬授業を経て本採用）。
          </p>
        </div>
        <a
          href={SITE_LINKS.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="keio-lp-btn keio-lp-btn--secondary keio-recruit-btn"
        >
          公式LINEから応募・質問する ↗
        </a>
      </div>
    </RevealSection>
  );
}
