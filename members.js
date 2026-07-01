const members = {

    shotaro: {
        image: "images/members/shotaro-profile.jpg",
        name: "SHOTARO",
        stageName: "Shotaro",
        realName: "Osaki Shotaro",
        koreanName: "오사키 쇼타로",
        birth: "25 November 2000",
        nation: "Japanese",
        height: "178 cm",
        weight: "—",
        blood: "A",
        mbti: "ISFP",
        position: "Main Dancer",

        facts: [
            "Lahir di Kanagawa, Jepang.",
            "Mulai menari sejak usia muda.",
            "Terkenal dengan kemampuan freestyle dance.",
            "Sangat menyukai fashion.",
            "Menyukai fotografi.",
            "Memiliki senyum yang khas.",
            "Menyukai kopi.",
            "Salah satu performer terbaik di atas panggung."
        ]
    },

    eunseok: {
        image: "images/members/eunseok-profile.jpg",
        name: "EUNSEOK",
        stageName: "Eunseok",
        realName: "Song Eunseok",
        koreanName: "송은석",
        birth: "19 Maret 2001",
        nation: "Korean",
        height: "180 cm",
        weight: "—",
        blood: "B",
        mbti: "ISFJ",
        position: "Vocalist",

        facts: [
            "Lahir di Korea Selatan.",
            "Dikenal dengan visualnya.",
            "Memiliki kepribadian yang tenang.",
            "Suka berolahraga.",
            "Menyukai musik dan film.",
            "Pandai berinteraksi dengan penggemar.",
            "Memiliki senyum yang hangat.",
            "Sering menjadi mood maker."
        ]
    },

    sungchan: {
        image: "images/members/sungchan-profile.jpg",
        name: "SUNGCHAN",
        stageName: "Sungchan",
        realName: "Jung Sungchan",
        koreanName: "정성찬",
        birth: "13 September 2001",
        nation: "Korean",
        height: "185 cm",
        weight: "—",
        blood: "A",
        mbti: "ESTP",
        position: "Rapper",

        facts: [
            "Memiliki tinggi badan yang menjulang.",
            "Pandai nge-rap.",
            "Sangat menyukai olahraga.",
            "Mudah akrab dengan orang baru.",
            "Menyukai game.",
            "Memiliki selera humor yang baik.",
            "Sangat percaya diri di atas panggung.",
            "Dikenal sebagai sosok yang ramah."
        ]
    }

};

function openMember(member){

    const data = members[member];

    document.getElementById("memberImage").src = data.image;

    document.getElementById("memberName").textContent = data.name;

    document.getElementById("stageName").textContent = data.stageName;

    document.getElementById("realName").textContent = data.realName;

    document.getElementById("koreanName").textContent = data.koreanName;

    document.getElementById("birth").textContent = data.birth;

    document.getElementById("nation").textContent = data.nation;

    document.getElementById("height").textContent = data.height;

    document.getElementById("weight").textContent = data.weight;

    document.getElementById("blood").textContent = data.blood;

    document.getElementById("mbti").textContent = data.mbti;

    document.getElementById("position").textContent = data.position;

    const factsList = document.getElementById("factsList");

    factsList.innerHTML = "";

    data.facts.forEach(fact => {

        const li = document.createElement("li");

        li.textContent = fact;

        factsList.appendChild(li);

    });

    document.getElementById("memberModal").style.display = "flex";

}

members.wonbin = {
    image: "images/members/wonbin-profile.jpg",
    name: "WONBIN",
    stageName: "Wonbin",
    realName: "Park Wonbin",
    koreanName: "박원빈",
    birth: "2 Maret 2002",
    nation: "Korean",
    height: "176 cm",
    weight: "—",
    blood: "AB",
    mbti: "INTJ",
    position: "Center, Vocalist",

    facts: [
        "Dikenal karena visualnya yang kuat.",
        "Menyukai bermain gitar.",
        "Senang mendengarkan musik rock.",
        "Memiliki gaya berpakaian yang khas.",
        "Perfeksionis saat latihan.",
        "Suka menghabiskan waktu sendiri.",
        "Memiliki karisma di atas panggung.",
        "Dekat dengan seluruh anggota."
    ]
};

members.sohee = {
    image: "images/members/sohee-profile.jpg",
    name: "SOHEE",
    stageName: "Sohee",
    realName: "Lee Sohee",
    koreanName: "이소희",
    birth: "21 November 2003",
    nation: "Korean",
    height: "174 cm",
    weight: "—",
    blood: "A",
    mbti: "INFP",
    position: "Main Vocalist",

    facts: [
        "Memiliki suara yang khas.",
        "Suka bernyanyi sejak kecil.",
        "Sering membuat anggota lain tertawa.",
        "Menyukai makanan manis.",
        "Ramah kepada penggemar.",
        "Cepat menghafal lagu baru.",
        "Selalu memberikan energi positif.",
        "Sangat menikmati tampil di atas panggung."
    ]
};

members.anton = {
    image: "images/members/anton-profile.jpg",
    name: "ANTON",
    stageName: "Anton",
    realName: "Lee Chanyoung",
    koreanName: "이찬영",
    birth: "21 Maret 2004",
    nation: "Korean-American",
    height: "186 cm",
    weight: "—",
    blood: "O",
    mbti: "INTP",
    position: "Maknae",

    facts: [
        "Lahir di Amerika Serikat.",
        "Pernah menjadi atlet renang.",
        "Pandai bermain cello.",
        "Menguasai bahasa Inggris dan Korea.",
        "Suka membuat musik.",
        "Memiliki suara yang lembut.",
        "Sangat dekat dengan keluarganya.",
        "Menjadi anggota termuda RIIZE."
    ]
};

/* ==========================
   CLOSE MODAL
========================== */

function closeMember() {

    document.getElementById("memberModal").style.display = "none";

}

/* ==========================
   CLICK OUTSIDE MODAL
========================== */

window.onclick = function(event) {

    const modal = document.getElementById("memberModal");

    if (event.target === modal) {

        closeMember();

    }

};

/* ==========================
   ESC KEY
========================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeMember();

    }

});