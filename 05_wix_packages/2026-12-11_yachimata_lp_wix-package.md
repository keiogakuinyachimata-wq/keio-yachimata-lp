---
title: "慶桜学院 LP Wix投入パッケージ（八街商圏ニーズ反映・微調整反映版）"
date: "2026-12-11"
status: "needs_review"
owner: "wix-packager"
next_agent: "human"
source_refs:
- "01_philosophy_and_market/core_philosophy.md"
- "01_philosophy_and_market/yachimata_insights.md"
- "01_philosophy_and_market/daily_market_yachimata.md"
- "03_copy_and_structure/2026-12-11_lp_copy-brief.md"
---

# Wixエディタでの投入・更新手順（八街商圏ニーズ反映・微調整反映版）

1. 本ファイル内の `<!-- WIX_EMBED_START -->` 〜 `<!-- WIX_EMBED_END -->` の間をコピーします。
2. Wixエディタの対象ページでHTML埋め込み要素を開き、「コードを入力」から貼り付けて「更新」を押します。
3. 本番公開前に、CTAリンク先（`#keio-faq` / `#keio-features` または実際の相談・体験URL）とPC・スマホプレビューを確認してください。

<!-- WIX_EMBED_START -->
<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>慶桜学院 | 系統学習×探究学習の八の字スパイラル</title>
<style>
:root {
  --keio-bg: #f8f9fb;
  --keio-surface: #ffffff;
  --keio-ink: #172033;
  --keio-muted: #52607a;
  --keio-primary: #1e3a8a;
  --keio-border: #dbe2ee;
  --keio-radius: 14px;
  --keio-shadow: 0 10px 28px rgba(23, 32, 51, 0.06);
}
* { box-sizing: border-box; }
body.keio-lp-body {
  margin: 0;
  padding: 24px 16px 48px;
  background: var(--keio-bg);
  color: var(--keio-ink);
  font-family: -apple-system, BlinkMacSystemFont, "Hiragino Kaku Gothic ProN", "Yu Gothic", Meiryo, sans-serif;
  line-height: 1.75;
}
.keio-lp-wrap { max-width: 960px; margin: 0 auto; }
.keio-lp-audience-bar {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 12px; background: var(--keio-surface); border: 1px solid var(--keio-border);
  border-radius: 999px; padding: 8px 12px; margin-bottom: 24px; box-shadow: var(--keio-shadow);
}
.keio-lp-audience-label { font-size: 13px; font-weight: 700; color: var(--keio-muted); padding-left: 10px; }
.keio-lp-tabs { display: flex; gap: 8px; }
.keio-lp-tab {
  border: none; border-radius: 999px; padding: 10px 20px; font-size: 14px; font-weight: 700;
  cursor: pointer; background: transparent; color: var(--keio-muted); transition: all 0.2s ease;
}
.keio-lp-tab[aria-selected="true"] { background: var(--keio-primary); color: #ffffff; }
.keio-lp-hero {
  background: linear-gradient(135deg, #172554 0%, #1e3a8a 60%, #1d4ed8 100%);
  color: #ffffff; border-radius: var(--keio-radius); padding: 36px 28px;
  margin-bottom: 28px; box-shadow: var(--keio-shadow);
  /* 【改修1】スマホ表示での高さ不足対策: 最小高さを設定 */
  min-height: calc(200px + 3vw);
}
.keio-lp-badge {
  display: inline-block; background: rgba(255, 255, 255, 0.16); color: #fef3c7;
  font-size: 12px; font-weight: 700; padding: 5px 12px; border-radius: 999px; margin-bottom: 14px;
}
.keio-lp-hero-title { margin: 0 0 14px; font-size: clamp(22px, 3.6vw, 34px); line-height: 1.35; font-weight: 800; }
.keio-lp-hero-sub { margin: 0 0 24px; font-size: 15px; color: rgba(255, 255, 255, 0.92); max-width: 760px; }
.keio-lp-cta-group { display: flex; flex-wrap: wrap; gap: 12px; }
.keio-lp-btn {
  display: inline-flex; align-items: center; justify-content: center; padding: 12px 22px;
  border-radius: 10px; font-size: 14px; font-weight: 700; text-decoration: none; cursor: pointer;
}
.keio-lp-btn--primary { background: #f59e0b; color: #172033; }
.keio-lp-btn--secondary { background: rgba(255, 255, 255, 0.14); color: #ffffff; border: 1px solid rgba(255, 255, 255, 0.45); }
.keio-lp-section { margin-bottom: 28px; }
.keio-lp-section-title {
  margin: 0 0 14px; font-size: 20px; font-weight: 800; color: var(--keio-ink);
  border-left: 4px solid var(--keio-primary); padding-left: 12px;
}
.keio-lp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.keio-lp-card {
  background: var(--keio-surface); border: 1px solid var(--keio-border);
  border-radius: var(--keio-radius); padding: 20px; box-shadow: var(--keio-shadow);
}
.keio-lp-card-title { margin: 0 0 10px; font-size: 16px; font-weight: 800; color: var(--keio-primary); }
.keio-lp-card p { margin: 0 0 10px; font-size: 14px; }
.keio-lp-card p:last-child { margin-bottom: 0; color: var(--keio-muted); }
.keio-lp-faq-list { display: flex; flex-direction: column; gap: 12px; }
.keio-lp-faq-item {
  background: var(--keio-surface); border: 1px solid var(--keio-border);
  border-radius: var(--keio-radius); padding: 16px 20px; box-shadow: var(--keio-shadow);
}
.keio-lp-faq-q { margin: 0 0 8px; font-size: 15px; font-weight: 800; }
.keio-lp-faq-a { margin: 0; font-size: 14px; color: var(--keio-muted); }
@media (max-width: 767px) {
  .keio-lp-grid { grid-template-columns: 1fr; }
  .keio-lp-hero { padding: 28px 20px; }
  .keio-lp-audience-bar { border-radius: 16px; }
}
</style>
</head>
<body class="keio-lp-body">
<div class="keio-lp-wrap">
<div class="keio-lp-audience-bar" role="region" aria-label="表示対象の切り替え">
  <span class="keio-lp-audience-label">慶桜学院（八街市エリア対応）案内ページ</span>
  <div class="keio-lp-tabs" role="tablist">
    <button id="tab-student" class="keio-lp-tab" role="tab" aria-selected="true" data-audience="student">生徒向け</button>
    <button id="tab-parent" class="keio-lp-tab" role="tab" aria-selected="false" data-audience="parent">保護者向け</button>
  </div>
</div>
<section class="keio-lp-hero" aria-live="polite">
  <span id="lp-badge" class="keio-lp-badge"></span>
  <h1 id="lp-hero-title" class="keio-lp-hero-title" tabindex="-1"></h1>
  <p id="lp-hero-sub" class="keio-lp-hero-sub"></p>
  <div class="keio-lp-cta-group">
    <!-- 【改修2】CTAリンクにdata-section属性を追加し、Wixエディタでのリンク先調整を容易化 -->
    <a id="lp-cta-primary" class="keio-lp-btn keio-lp-btn--primary" href="#keio-faq" data-section="faq"></a>
    <a id="lp-cta-secondary" class="keio-lp-btn keio-lp-btn--secondary" href="#keio-features" data-section="features"></a>
  </div>
</section>
<section id="keio-features" class="keio-lp-section">
  <h2 id="lp-features-heading" class="keio-lp-section-title"></h2>
  <div id="lp-features-grid" class="keio-lp-grid"></div>
</section>
<section id="keio-faq" class="keio-lp-section">
  <h2 id="lp-faq-heading" class="keio-lp-section-title"></h2>
  <div id="lp-faq-list" class="keio-lp-faq-list"></div>
</section>
</div>
<script>
(function () {
  const LP_DATA = {
    student: {
      badge: "生徒向け｜八街市エリア・自分らしい学びと進路へ",
      heroTitle: "「やらされる勉強」から、「自分で問い、自分の未来を動かす学び」へ。",
      heroSub: "基礎をしっかり固める「系統学習」と、気になるテーマを深く掘り下げる「探究学習」を行き来しながら、学校のテストも、自分の進路や生き方も、自分のペースで切り拓く力を育てます。",
      ctaPrimary: "まずは体験・相談してみる",
      ctaSecondary: "慶桜学院の学びをのぞく",
      featuresHeading: "生徒向け｜学びの3つの特徴",
      features: [
        {
          title: "① 自分のペースで「わかる・できる」が増える系統学習",
          p1: "科学的な学習法と問題解決のステップで、つまずきポイントを明確にしながら基礎学力を着実に積み上げます。",
          p2: "「何から手をつければいいかわからない」「宿題や管理ばかりで苦しくなりそう」を減らし、自分の力で解ける手応えを実感できます。"
        },
        {
          title: "② 「なんでだろう？」を形にする科学的探究・キャリア探究",
          p1: "興味のあるテーマや社会課題、高校・大学・学部などの比較を通して、「自分は何に惹かれるのか」「どんな生き方をしたいのか」を探ります。",
          p2: "まだ夢や志望校が決まっていなくても大丈夫。正解がひとつではない問いに向き合うことで、考える力ややり抜く力が自然と身につきます。"
        },
        {
          title: "③ 基礎と探究を行き来する「八の字スパイラル」",
          p1: "知識を学ぶだけで終わらせず、問いを立てて調べ、また基礎に戻って確かめる――その行き来を繰り返すことで、普段のテストにも、総合型・学校推薦型選抜にもつながる本当の力が育ちます。",
          p2: "部活や学校生活、自分の興味とつながりながら、「わかる」と「おもしろい」を少しずつ広げていけます。"
        }
      ],
      faqHeading: "生徒向け｜よくある質問",
      faqs: [
        {
          q: "Q. まだ将来の夢ややりたいことが決まっていなくても大丈夫ですか？",
          a: "A. 大丈夫です。慶桜学院のキャリア探究は、最初から夢が決まっている人だけのものではありません。自己分析や社会課題、高校・大学・学部の違いなどを比べる中で、少しずつ「自分の好きや興味の輪郭」を見つけていくことができます。"
        },
        {
          q: "Q. 勉強が苦手でもついていけますか？",
          a: "A. はい。系統学習では科学的な学習法と問題解決型のアプローチを取り入れ、どこでつまずいているかを整理しながら進めます。得意・不得意を決めつけず、自分に合った進め方を一緒に作っていきます。"
        },
        {
          q: "Q. 塾に行くと、一方的な講義や厳しい管理ばかりになりませんか？",
          a: "A. ただ押し付けたり詰め込んだりするのではなく、生徒自身が納得して前に進めることを大切にしています。自分のペースや興味を活かしながら、「自分でできた」という手応えを積み重ねていけます。"
        }
      ]
    },
    parent: {
      badge: "保護者向け｜八街市エリア・基礎学力と主体性の両立",
      heroTitle: "確かな基礎学力と、変化の時代を切り拓く主体性を。お子さまの「幸せな未来」につながる次世代の学び。",
      heroSub: "八街市など地域の学びを支えながら、科学的学習法による「系統学習」と、科学的探究・キャリア探究を連動させた「八の字スパイラル学習カリキュラム」で、従来の学力も総合型・学校推薦型選抜で問われる力も着実に養成します。",
      ctaPrimary: "学習相談・説明を申し込む",
      ctaSecondary: "カリキュラムの詳細を見る",
      featuresHeading: "保護者向け｜学びの3つの特徴",
      features: [
        {
          title: "① 科学的学習法と問題解決型指導による「確かな基礎学力」",
          p1: "感覚や気合いに頼らず、科学的学習法と問題解決型学習指導によって、効果的・効率的に認知能力（基礎学力・思考力）を育てます。",
          p2: "従来の学力基盤を軽視せず、日々の学習の質を高めることで、定期テストや受験に向けた土台をしっかりと築きます。"
        },
        {
          title: "② 科学的探究・キャリア探究で育てる「主体性と非認知能力」",
          p1: "「科学的探究」で課題発見と論理的・科学的解決力を、「キャリア探究」で自己理解や社会課題、高校・大学・学部などの分析を通じた進路選択・行動力を養います。",
          p2: "「勉強しなさい」と言わなくても自分で考え動ける姿や、変化の激しい時代に必要な粘り強さ・自己効力感を丁寧に育みます。"
        },
        {
          title: "③ 「八の字スパイラル」で両立する、これからの入試と一生役立つ力",
          p1: "「系統学習」と「探究学習」を切り離さず、八の字スパイラルとして循環させることで、知識の定着と探究・表現・判断力を連動させます。",
          p2: "従来の学力試験と、これからの総合型選抜・公募制学校型推薦の双方に対応できる力を育て、お子さまが社会で自信を持って活躍し、自分自身の幸せと社会貢献へつなげることを目指します。"
        }
      ],
      faqHeading: "保護者向け｜よくある質問",
      faqs: [
        {
          q: "Q. 探究やキャリア教育に力を入れることで、基礎学力や受験勉強がおろそかになりませんか？",
          a: "A. 基礎学力を疎かにしない設計にしています。慶桜学院では、科学的学習法と問題解決型学習指導による「系統学習」を柱とし、探究学習と「八の字スパイラル」で結びつけることで、従来の学力養成と、総合型・学校推薦型選抜で求められる力の両立を図ります。"
        },
        {
          q: "Q. まだ進路や志望学部が定まっていない段階でも相談できますか？",
          a: "A. もちろんです。キャリア探究では、自己分析や社会課題、高校・大学・学部などの比較・分析を通じて自己理解を深め、お子さま自身がより良い生き方を考え、模索し、行動できるよう伴走します。早い段階から視野を広げるきっかけとしてもご活用いただけます。"
        },
        {
          q: "Q. 八街市周辺からの通塾のしやすさや、子どもが無理なく続けられるか心配です。",
          a: "A. お子さまのペースや生活リズムに合わせながら、無理なく続けられる進め方を一緒に設計していきます。通塾時間・送迎・学習相談など、ご家庭の状況に合わせて丁寧にお話しできますので、まずはお気軽にご相談ください。"
        }
      ]
    }
  };
  const tabs = document.querySelectorAll(".keio-lp-tab");
  const badgeEl = document.getElementById("lp-badge");
  const titleEl = document.getElementById("lp-hero-title");
  const subEl = document.getElementById("lp-hero-sub");
  const ctaPrimaryEl = document.getElementById("lp-cta-primary");
  const ctaSecondaryEl = document.getElementById("lp-cta-secondary");
  const featuresHeadingEl = document.getElementById("lp-features-heading");
  const featuresGridEl = document.getElementById("lp-features-grid");
  const faqHeadingEl = document.getElementById("lp-faq-heading");
  const faqListEl = document.getElementById("lp-faq-list");

  function renderAudience(audience, shouldFocusTitle) {
    const data = LP_DATA[audience] || LP_DATA.student;
    tabs.forEach((tab) => tab.setAttribute("aria-selected", String(tab.dataset.audience === audience)));
    badgeEl.textContent = data.badge;
    titleEl.textContent = data.heroTitle;
    subEl.textContent = data.heroSub;
    ctaPrimaryEl.textContent = data.ctaPrimary;
    ctaSecondaryEl.textContent = data.ctaSecondary;
    featuresHeadingEl.textContent = data.featuresHeading;
    faqHeadingEl.textContent = data.faqHeading;

    featuresGridEl.innerHTML = "";
    data.features.forEach((item) => {
      const card = document.createElement("article");
      card.className = "keio-lp-card";
      const h3 = document.createElement("h3");
      h3.className = "keio-lp-card-title";
      h3.textContent = item.title;
      const p1 = document.createElement("p");
      p1.textContent = item.p1;
      const p2 = document.createElement("p");
      p2.textContent = item.p2;
      card.append(h3, p1, p2);
      featuresGridEl.appendChild(card);
    });

    faqListEl.innerHTML = "";
    data.faqs.forEach((faq) => {
      const box = document.createElement("div");
      box.className = "keio-lp-faq-item";
      const q = document.createElement("h3");
      q.className = "keio-lp-faq-q";
      q.textContent = faq.q;
      const a = document.createElement("p");
      a.className = "keio-lp-faq-a";
      a.textContent = faq.a;
      box.append(q, a);
      faqListEl.appendChild(box);
    });

    if (shouldFocusTitle && typeof titleEl.focus === "function") {
      try {
        titleEl.focus({ preventScroll: true });
      } catch (e) {
        // preventScroll未サポート環境でのフォールバック
        titleEl.focus();
      }
    }
  }
  tabs.forEach((tab) => tab.addEventListener("click", () => renderAudience(tab.dataset.audience, true)));
  renderAudience("student", false);
})();
</script>
</body>
</html>
<!-- WIX_EMBED_END -->
