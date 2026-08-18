// ==============================
// ②お届け先ポップアップの開閉処理
// ==============================

const addressButton = document.getElementById('addressButton');
const addressPopup = document.getElementById('addressPopup');
const closePopup = document.getElementById('closePopup');
const countryButton = document.getElementById('countryButton');
const countryList = document.getElementById('countryList');
const addressTopText = document.getElementById('addressTopText');
const addressMainText = document.getElementById('addressMainText');
const countryItems = document.querySelectorAll('.country-item');
const countryName = document.getElementById('countryName');

// お届け先ポップアップを開く
addressButton.addEventListener('click', function() {
    addressPopup.classList.add('is-open');
});


// ×ボタンでポップアップ全体を閉じる
closePopup.addEventListener('click', function() {
    addressPopup.classList.remove('is-open');
});

// 「選択する」をクリックしたら国リストを開閉
countryButton.addEventListener('click', function() {
    countryList.classList.toggle('is-open');
});

// 国をクリックしたら「場所を更新する」を国名に変更
countryItems.forEach(function(country) {
    country.addEventListener('click', function() {

        // クリックした国名を取得
        const countryName = country.textContent;

        // 上段の「川口 332-****」を消して「お届け先:」だけにする
        addressTopText.textContent = 'お届け先:';

        // 下段の「場所を更新する」を選択した国名に変更
        addressMainText.textContent = countryName;

        // 国リストを閉じる
        countryList.classList.remove('is-open');

        // お届け先ポップアップを閉じる
        addressPopup.classList.remove('is-open');
    });
});

// ==============================
// ②郵便番号入力→確認ポップアップの処理
// ==============================

const postForm = document.querySelector('.post-form');
const zipInputs = document.querySelectorAll('.post-form input');
const addressConfirmPopup = document.getElementById('addressConfirmPopup');
const closeConfirmPopup = document.getElementById('closeConfirmPopup');
const confirmZipText = document.getElementById('confirmZipText');
const confirmDoneBtn = document.getElementById('confirmDoneBtn');
const zipErrorText = document.getElementById('zipErrorText');

// 完了ボタンを押すまで保持しておく確定前の値
let confirmedZip = '';
let confirmedAddress = '';

// 「保存」をクリックしたら郵便番号から住所を取得して確認ポップアップを表示
postForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const zipFirst = zipInputs[0].value;
    const zipSecond = zipInputs[1].value;
    const isValidZip = /^\d{3}$/.test(zipFirst) && /^\d{4}$/.test(zipSecond);

    // 桁数が正しくない場合はエラー表示のみ行う
    if (!isValidZip) {
        zipErrorText.classList.add('is-open');
        return;
    }

    // zipcloud（郵便番号検索API）に問い合わせる
    fetch('https://zipcloud.ibsnet.co.jp/api/search?zipcode=' + zipFirst + zipSecond)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            const result = data.results ? data.results[0] : null;

            // 該当する住所が見つからない場合もエラー表示にする
            if (!result) {
                zipErrorText.classList.add('is-open');
                return;
            }

            zipErrorText.classList.remove('is-open');

            confirmedZip = zipFirst + '-' + zipSecond;
            confirmedAddress = result.address2 + result.address3;

            // 確認ポップアップに郵便番号を表示
            confirmZipText.textContent = confirmedZip;

            // 郵便番号ポップアップを閉じて確認ポップアップを開く
            addressPopup.classList.remove('is-open');
            addressConfirmPopup.classList.add('is-open');
        })
        .catch(function() {
            zipErrorText.classList.add('is-open');
        });
});

// ×ボタンで確認ポップアップを閉じる（ヘッダーには反映しない）
closeConfirmPopup.addEventListener('click', function() {
    addressConfirmPopup.classList.remove('is-open');
});

// 「完了」をクリックしたらヘッダーのお届け先表示に反映する
confirmDoneBtn.addEventListener('click', function() {
    addressTopText.textContent = 'お届け先:';
    addressMainText.textContent = confirmedAddress
        ? confirmedAddress + ' ' + confirmedZip
        : confirmedZip;

    addressConfirmPopup.classList.remove('is-open');
});

// ==============================
// ③検索フォームのカテゴリー選択処理
// ==============================

const categoryList = document.getElementById('categoryList');
const categoryLabel = document.getElementById('categoryLabel');

// カテゴリーを選択したらラベルの表示を選択したカテゴリー名に変更
categoryList.addEventListener('change', function() {
    const selectedOption = categoryList.options[categoryList.selectedIndex];
    categoryLabel.textContent = selectedOption.textContent;
});

// ==============================
// ④言語変更ポップアップの開閉処理
// ==============================

const languageWrap = document.querySelector('.language-wrap');
const languagePopup = document.querySelector('.language-popup');

// マウスが乗ったらポップアップを開く
// header-scroll-viewportのoverflow-y:hiddenでクリップされるため、
// position:fixedにしてJPボタンの実際の表示位置を基準に座標をセットする
languageWrap.addEventListener('mouseenter', function() {
    const rect = languageWrap.getBoundingClientRect();
    languagePopup.style.top = rect.bottom + 'px';
    languagePopup.style.right = (window.innerWidth - rect.right) + 'px';
    languagePopup.classList.add('is-open');
});

// マウスが外れたらポップアップを閉じる
languageWrap.addEventListener('mouseleave', function() {
    languagePopup.classList.remove('is-open');
});

// ==============================
// ⑤ログインポップアップの開閉処理（hover使用）
// ==============================

const loginWrap = document.querySelector('.login-wrap');
const accountPopup = document.querySelector('.account-popup');

// マウスが乗ったらポップアップを開く
loginWrap.addEventListener('mouseenter', function() {
    const rect = loginWrap.getBoundingClientRect();
    accountPopup.style.top = rect.bottom + 'px';
    accountPopup.style.right = (window.innerWidth - rect.right) + 'px';
    accountPopup.classList.add('is-open');
});

// マウスが外れたらポップアップを閉じる
loginWrap.addEventListener('mouseleave', function() {
    accountPopup.classList.remove('is-open');
});

// ==============================
// サイドメニューの開閉処理
// ==============================

const navButton = document.getElementById('navButton');
const sideMenu = document.getElementById('sideMenu');
const sideMenuClose = document.getElementById('sideMenuClose');
// 暗い背景
const overlay = document.getElementById('overlay');

// 「すべて」をクリック → サイドメニューを開く
navButton.addEventListener('click', function() {
    sideMenu.classList.add('is-open');
    sideMenuClose.classList.add("active");
    overlay.classList.add('is-open');
});

// ×をクリック → サイドメニューを閉じる
sideMenuClose.addEventListener('click', function() {
    sideMenu.classList.remove('is-open');
    sideMenuClose.classList.remove("active");
    overlay.classList.remove('is-open');
});