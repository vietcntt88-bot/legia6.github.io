
    function openPolicy(type) {
      const modal=document.getElementById('policy-'+type);if(modal instanceof HTMLDialogElement&&!modal.open){modal.showModal();modal.scrollTop=0;modal.querySelector('.policy-close')?.focus({preventScroll:true});}
    }
    function closePolicy(type){const modal=document.getElementById('policy-'+type);if(modal instanceof HTMLDialogElement&&modal.open)modal.close();}
    document.querySelectorAll('dialog.policy-modal').forEach(modal=>modal.addEventListener('click',e=>{if(e.target!==modal)return;const rect=modal.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close();}));
    document.getElementById('v55LoadMap')?.addEventListener('click',function(){const frame=document.getElementById('v55MapFrame');if(frame.hidden){if(!frame.getAttribute('src'))frame.src=frame.dataset.src;frame.hidden=false;this.textContent='Ẩn bản đồ';this.setAttribute('aria-expanded','true');}else{frame.hidden=true;frame.removeAttribute('src');this.textContent='Xem bản đồ tại đây';this.setAttribute('aria-expanded','false');}});
    document.getElementById('v55AboutBrowse')?.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigateTo('/','Trang chủ - Nệm Lê Gia',{type:'home'});document.getElementById('productListTitle')?.scrollIntoView({block:'start'});});

    const V4_IMAGES = {"https://i.ibb.co/21csQg0p/Chat-GPT-Image-22-18-25-17-thg-7-2026.png":"/assets/media/cf115c367bf19c.webp","https://i.ibb.co/4ZP1M9Hy/nemthangloichinhhang-vn-cstn-susu-original-cao-su-thien-nhien-1.png":"/assets/media/053d677e0a4006.webp","https://i.ibb.co/4zgnWqz/Elegant-Pastel-Bedroom-Mattress-Retreat.png":"/assets/media/6df78b2ed09710.webp","https://i.ibb.co/B51cqgnt/Chat-GPT-Image-10-57-49-17-thg-6-2026-1.webp":"/assets/media/e754a8f2c0230b.webp","https://i.ibb.co/BH36N924/50c53038-1c73-46fb-89b8-4a6348563986.jpg":"/assets/media/9739a13ab34a58.webp","https://i.ibb.co/DjmcrVB/3-18-1.jpg":"/assets/media/bed951ad23d753.webp","https://i.ibb.co/FbfcrSsH/7269-dem-lo-xo-tui-cuon-vimatt-elan-1.png":"/assets/media/41d51f611be461.webp","https://i.ibb.co/JW4WnFTs/7591d458-d670-409c-81dc-fabb969344fd.jpg":"/assets/media/a01122a4ddb72b.webp","https://i.ibb.co/LXspK69t/b99a3798-7b51-494e-80f2-5a7cb0f5ceb6.png":"/assets/media/59aa4e42c0c50f.webp","https://i.ibb.co/NgNB0tnR/1126-topper-nem-da-nang.jpg":"/assets/media/717942576723e5.webp","https://i.ibb.co/Pz5WQb8J/everon.jpg":"/assets/media/5f96eab184f7c0.webp","https://i.ibb.co/Pzj7G7NL/4f7ef563ece16dbf34f0.jpg":"/assets/media/94845ee16f82bd.webp","https://i.ibb.co/Q7sZgRNQ/nem-cao-su-thien-nhien-friendly-dong-phu-1-1.jpg":"/assets/media/a28cddc0abfe6b.webp","https://i.ibb.co/QvRr3RVS/5-3.jpg":"/assets/media/7c8310ae590e27.webp","https://i.ibb.co/SDBk2g6w/bfdb34f8-2632-478f-a56f-93fa242ed714.jpg":"/assets/media/d7f54c261a5d10.webp","https://i.ibb.co/bMpBKPFF/nem-lo-xo-tui-karina-nem-uu-viet.png":"/assets/media/badd9302a6ad45.webp","https://i.ibb.co/dJ7JD98q/nem-cao-su-unique-5-1.jpg":"/assets/media/00d60a2725c280.webp","https://i.ibb.co/fGGDhxYG/Chat-GPT-Image-Jul-29-2026-03-19-31-PM.png":"/assets/media/e170b34de57866.webp","https://i.ibb.co/gZfzzK6f/a0ec5640-609d-436a-a21c-0b5cb53742b2.jpg":"/assets/media/2a3822cb2cbd91.webp","https://i.ibb.co/m5LJs5B9/7a2a4fc5-9eda-4f13-8a18-bad94a016a67.jpg":"/assets/media/487b519ec359ac.webp","https://i.ibb.co/nqHhmggT/diamond.jpg":"/assets/media/dabc491b05acd8.webp","https://i.ibb.co/pjgp9Wbt/Untitled.png":"/assets/media/5ea8239474e703.webp","https://i.ibb.co/pvR7j6Jt/csn-thangloi.jpg":"/assets/media/ded879f549deab.webp","https://i.ibb.co/sp3gDy4v/62-bao-ve-nem-chong-tham-da-nang.jpg":"/assets/media/56200bba93c700.webp","https://i.ibb.co/zTvPP7JC/da5ce066-b480-4e73-aa65-dd5c0c978915.jpg":"/assets/media/b6b67d75ecae14.webp","https://i.ibb.co/zW9TWT9v/Nem-CSTN-Lien-A-Classic-1.jpg":"/assets/media/8ab63d8077e046.webp"};
    const V43_THUMBS = {"https://i.ibb.co/21csQg0p/Chat-GPT-Image-22-18-25-17-thg-7-2026.png":"/assets/media/cf115c367bf19c-480.webp","https://i.ibb.co/4ZP1M9Hy/nemthangloichinhhang-vn-cstn-susu-original-cao-su-thien-nhien-1.png":"/assets/media/053d677e0a4006-480.webp","https://i.ibb.co/4zgnWqz/Elegant-Pastel-Bedroom-Mattress-Retreat.png":"/assets/media/6df78b2ed09710-480.webp","https://i.ibb.co/B51cqgnt/Chat-GPT-Image-10-57-49-17-thg-6-2026-1.webp":"/assets/media/e754a8f2c0230b-480.webp","https://i.ibb.co/BH36N924/50c53038-1c73-46fb-89b8-4a6348563986.jpg":"/assets/media/9739a13ab34a58-480.webp","https://i.ibb.co/DjmcrVB/3-18-1.jpg":"/assets/media/bed951ad23d753-480.webp","https://i.ibb.co/FbfcrSsH/7269-dem-lo-xo-tui-cuon-vimatt-elan-1.png":"/assets/media/41d51f611be461-480.webp","https://i.ibb.co/JW4WnFTs/7591d458-d670-409c-81dc-fabb969344fd.jpg":"/assets/media/a01122a4ddb72b-480.webp","https://i.ibb.co/LXspK69t/b99a3798-7b51-494e-80f2-5a7cb0f5ceb6.png":"/assets/media/59aa4e42c0c50f-480.webp","https://i.ibb.co/NgNB0tnR/1126-topper-nem-da-nang.jpg":"/assets/media/717942576723e5-480.webp","https://i.ibb.co/Pz5WQb8J/everon.jpg":"/assets/media/5f96eab184f7c0-480.webp","https://i.ibb.co/Pzj7G7NL/4f7ef563ece16dbf34f0.jpg":"/assets/media/94845ee16f82bd-480.webp","https://i.ibb.co/Q7sZgRNQ/nem-cao-su-thien-nhien-friendly-dong-phu-1-1.jpg":"/assets/media/a28cddc0abfe6b-480.webp","https://i.ibb.co/QvRr3RVS/5-3.jpg":"/assets/media/7c8310ae590e27-480.webp","https://i.ibb.co/SDBk2g6w/bfdb34f8-2632-478f-a56f-93fa242ed714.jpg":"/assets/media/d7f54c261a5d10-480.webp","https://i.ibb.co/bMpBKPFF/nem-lo-xo-tui-karina-nem-uu-viet.png":"/assets/media/badd9302a6ad45-480.webp","https://i.ibb.co/dJ7JD98q/nem-cao-su-unique-5-1.jpg":"/assets/media/00d60a2725c280-480.webp","https://i.ibb.co/fGGDhxYG/Chat-GPT-Image-Jul-29-2026-03-19-31-PM.png":"/assets/media/e170b34de57866-480.webp","https://i.ibb.co/gZfzzK6f/a0ec5640-609d-436a-a21c-0b5cb53742b2.jpg":"/assets/media/2a3822cb2cbd91-480.webp","https://i.ibb.co/m5LJs5B9/7a2a4fc5-9eda-4f13-8a18-bad94a016a67.jpg":"/assets/media/487b519ec359ac-480.webp","https://i.ibb.co/nqHhmggT/diamond.jpg":"/assets/media/dabc491b05acd8-480.webp","https://i.ibb.co/pjgp9Wbt/Untitled.png":"/assets/media/5ea8239474e703-480.webp","https://i.ibb.co/pvR7j6Jt/csn-thangloi.jpg":"/assets/media/ded879f549deab-480.webp","https://i.ibb.co/sp3gDy4v/62-bao-ve-nem-chong-tham-da-nang.jpg":"/assets/media/56200bba93c700-480.webp","https://i.ibb.co/zTvPP7JC/da5ce066-b480-4e73-aa65-dd5c0c978915.jpg":"/assets/media/b6b67d75ecae14-480.webp","https://i.ibb.co/zW9TWT9v/Nem-CSTN-Lien-A-Classic-1.jpg":"/assets/media/8ab63d8077e046-480.webp"};
    function displayThumb(url){return Object.prototype.hasOwnProperty.call(V43_THUMBS,url)?V43_THUMBS[url]:displayImage(url);}
    // Broken original images get a neutral, explicitly marked placeholder, never a substitute product.
    const missingImage='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgNDUwIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQ1MCIgZmlsbD0iI2YxZWVlNyIvPjx0ZXh0IHg9IjMwMCIgeT0iMjI1IiBmb250LXNpemU9IjI0IiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzUyNjg1YiI+4bqibmggY2jGsGEgdOG6o2kgxJHGsOG7o2M8L3RleHQ+PC9zdmc+';
    function imageFallback(img){
      if(img.closest('.v55-footer-confirm')){img.hidden=true;return;}
      if(img.dataset.fallback==='1')return;
      img.dataset.fallback='1'; img.removeAttribute('srcset');img.src=missingImage;
      if(!img.alt)img.alt='Ảnh chưa tải được';
    }
    document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement&&e.target.getAttribute('src'))imageFallback(e.target);},true);
    document.querySelectorAll('img[src]').forEach(img=>{if(img.complete&&!img.naturalWidth)imageFallback(img);});

    function displayImage(url){return Object.prototype.hasOwnProperty.call(V4_IMAGES,url)?V4_IMAGES[url]:url;}
    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xwvwzorl';
    const PHONE_NUMBER = "0905513984";
    function discountedPrice(original, percent) { return Math.round(original * (100 - percent) / 100 / 1000) * 1000; }

    function normalizePhone(raw) {
        let p = String(raw || '').replace(/[\s.\-()]/g, '');
        if (p.startsWith('+84')) p = '0' + p.slice(3);
        else if (/^84\d{9,10}$/.test(p)) p = '0' + p.slice(2);
        return p;
    }
    const PHONE_REGEX = /^0\d{9,10}$/;

    function removeDiacritics(str) {
        return String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
    }
    function normText(str) { return removeDiacritics(str).toLowerCase(); }

    const productsDB = {
        "van-thanh": {
            name: "NỆM CSTN VẠN THÀNH",
            desc: "Nệm cao su thiên nhiên Vạn Thành có bề mặt thoáng khí và độ đàn hồi cao. Lõi cao su nâng đỡ cơ thể và nhanh chóng trở lại hình dạng ban đầu khi bạn trở mình.",
            img: "https://i.ibb.co/dJ7JD98q/nem-cao-su-unique-5-1.jpg",
            oldPrices: { "1m x 2m x 10cm":9910000,"1m2 x 2m x 10cm":11300000,"1m4 x 2m x 10cm":13070000,"1m6 x 2m x 10cm":14340000,"1m8 x 2m x 10cm":16150000,"2m x 2m x 10cm":18530000 },
            discountPercent: 22, category: "cao-su-thien-nhien", slug: "van-thanh",
            keywords: ["cao su thiên nhiên", "nệm cao su", "cao su tự nhiên", "kháng khuẩn", "thoáng khí", "nâng đỡ cột sống"]
        },
        "dong-phu": {
            name: "NỆM CSTN ĐỒNG PHÚ",
            desc: "Nệm Đồng Phú Friendly có bề mặt mềm và thoáng khí. Lõi cao su thiên nhiên tạo độ êm khi nằm, đồng thời giữ được độ đàn hồi khi bạn đổi tư thế.",
            img: "https://i.ibb.co/Q7sZgRNQ/nem-cao-su-thien-nhien-friendly-dong-phu-1-1.jpg",
            oldPrices: { "1m x 2m x 10cm":9250000,"1m2 x 2m x 10cm":10300000,"1m4 x 2m x 10cm":11950000,"1m6 x 2m x 10cm":13550000,"1m8 x 2m x 10cm":15350000,"2m x 2m x 10cm":17450000,"2m2 x 2m x 10cm":19050000 },
            discountPercent: 28, category: "cao-su-thien-nhien", slug: "dong-phu",
            keywords: ["cao su thiên nhiên", "friendly", "êm ái", "bền bỉ", "thoáng khí"]
        },
        "lien-a": {
            name: "NỆM CSTN LIÊN Á",
            desc: "Liên Á Classic sử dụng 100% mủ cao su tự nhiên. Bề mặt đàn hồi theo đường cong cơ thể, giúp phân tán áp lực ở vai và hông khi nằm.",
            img: "https://i.ibb.co/zW9TWT9v/Nem-CSTN-Lien-A-Classic-1.jpg",
            oldPrices: { "1m0 x 2m x 10cm":9990000,"1m2 x 2m x 10cm":11190000,"1m4 x 2m x 10cm":12890000,"1m6 x 2m x 10cm":14290000,"1m8 x 2m x 10cm":16390000,"2m x 2m x 10cm":20490000,"2m x 2m2 x 10cm":24290000 },
            discountPercent: 16, category: "cao-su-thien-nhien", slug: "lien-a",
            keywords: ["cao su thiên nhiên", "nguyên chất", "đàn hồi", "không dị ứng"]
        },
        "thang-loi": {
            name: "NỆM CSTN THẮNG LỢI",
            desc: "Nệm cao su thiên nhiên Thắng Lợi có độ cứng vừa phải. Lõi cao su đặc giúp phân tán trọng lượng cơ thể, phù hợp nếu bạn thích cảm giác nằm êm nhưng ít lún.",
            img: "https://i.ibb.co/4ZP1M9Hy/nemthangloichinhhang-vn-cstn-susu-original-cao-su-thien-nhien-1.png",
            oldPrices: { "1m0 x 2m x 10cm":12333000,"1m2 x 2m x 10cm":12833000,"1m4 x 2m x 10cm":13917000,"1m6 x 2m x 10cm":15000000,"1m8 x 2m x 10cm":17083000 },
            discountPercent: 40, category: "cao-su-thien-nhien", slug: "thang-loi",
            keywords: ["cao su thiên nhiên", "cao cấp", "siêu bền", "điều hòa nhiệt độ"]
        },
        "png": {
            name: "NỆM CSTN PNG",
            desc: "Nệm PNG sử dụng mủ cao su thiên nhiên trong nước. Bề mặt thoáng khí, có độ đàn hồi tốt. Nệm dày 10 cm, có hai cỡ giường là 160 × 200 cm và 180 × 200 cm. Giảm 25%.",
            img: "https://i.ibb.co/DjmcrVB/3-18-1.jpg",
            oldPrices: { "1m6 x 2m x 10cm":9888000, "1m8 x 2m x 10cm":10900000 },
            discountPercent: 25, category: "cao-su-thien-nhien", slug: "png",
            keywords: ["cao su thiên nhiên", "trong nước", "đàn hồi", "bền bỉ", "kháng khuẩn"]
        },
        "csn-thang-loi": {
            name: "NỆM CAO SU TỔNG HỢP CSN THẮNG LỢI",
            desc: "Nệm cao su tổng hợp CSN Thắng Lợi có độ cứng vừa phải, lõi đặc và bề mặt dễ vệ sinh. Bạn có thể chọn độ dày 10, 15 hoặc 20 cm theo chiều cao của khung giường.",
            img: "https://i.ibb.co/pvR7j6Jt/csn-thangloi.jpg",
            oldPrices: { "1m0 x 2m x 10cm":3500000,"1m2 x 2m x 10cm":3722000,"1m4 x 2m x 10cm":3944000,"1m6 x 2m x 10cm":4167000,"1m8 x 2m x 10cm":4611000, "1m0 x 2m x 15cm":4944000,"1m2 x 2m x 15cm":5167000,"1m4 x 2m x 15cm":5389000,"1m6 x 2m x 15cm":5611000,"1m8 x 2m x 15cm":6056000, "1m0 x 2m x 20cm":6167000,"1m2 x 2m x 20cm":6389000,"1m4 x 2m x 20cm":6611000,"1m6 x 2m x 20cm":6833000,"1m8 x 2m x 20cm":7278000 },
            discountPercent: 55, category: "cao-su-tong-hop", slug: "csn-thang-loi",
            keywords: ["cao su tổng hợp", "thắng lợi", "chất lượng cao", "độ dày đa dạng"]
        },
        "diamond": {
            name: "NỆM CAO SU TỔNG HỢP DIAMOND",
            desc: "Nệm cao su tổng hợp Diamond có bề mặt êm và phần lõi đàn hồi. Ba lựa chọn độ dày 10, 15 và 20 cm giúp bạn điều chỉnh chiều cao mặt nệm cho vừa với giường.",
            img: "https://i.ibb.co/nqHhmggT/diamond.jpg",
            oldPrices: { "1m0 x 2m x 10cm":3560000,"1m2 x 2m x 10cm":3760000,"1m4 x 2m x 10cm":3960000,"1m6 x 2m x 10cm":4160000,"1m8 x 2m x 10cm":4360000, "1m0 x 2m x 15cm":4140000,"1m2 x 2m x 15cm":4480000,"1m4 x 2m x 15cm":4820000,"1m6 x 2m x 15cm":5160000,"1m8 x 2m x 15cm":5640000, "1m0 x 2m x 20cm":5160000,"1m2 x 2m x 20cm":5560000,"1m4 x 2m x 20cm":5960000,"1m6 x 2m x 20cm":6360000,"1m8 x 2m x 20cm":6900000 },
            discountPercent: 50, category: "cao-su-tong-hop", slug: "diamond",
            keywords: ["cao su tổng hợp", "diamond", "đàn hồi", "bền bỉ"]
        },
        "comfort": {
            name: "NỆM FOAM CAO CẤP COMFORT",
            desc: "Nệm Comfort có lõi foam ép tỉ trọng cao giúp phân tán trọng lượng cơ thể. Nệm có hai lớp áo. Lớp trong ôm sát lõi để hạn chế bụi bẩn, lớp ngoài bằng vải gấm mềm và thoáng.",
            img: "https://i.ibb.co/4zgnWqz/Elegant-Pastel-Bedroom-Mattress-Retreat.png",
            oldPrices: { "1m0 x 2m x 10cm": 2720000, "1m2 x 2m x 10cm": 2850000, "1m4 x 2m x 10cm": 3000000, "1m6 x 2m x 10cm": 3190000, "1m8 x 2m x 10cm": 3540000, "2m x 2m x 10cm": 3940000, "2m2 x 2m x 10cm": 4360000 },
            discountPercent: 15, category: "cao-su-tong-hop", slug: "comfort",
            keywords: ["foam", "cao su tổng hợp", "comfort", "mút ép", "vải gấm"]
        },
        "everon": {
            name: "NỆM BÔNG ÉP EVERON (HÀN QUỐC)",
            desc: "Nệm bông ép Everon của Hàn Quốc có lõi bông ép mật độ cao, độ cứng vừa phải và bề mặt thoáng. Nệm phù hợp với người thích mặt nằm phẳng, ít lún và dễ vệ sinh.",
            img: "https://i.ibb.co/Pz5WQb8J/everon.jpg",
            oldPrices: { "1m0 x 2m x 9cm":2990000,"1m2 x 2m x 9cm":3590000,"1m4 x 2m x 9cm":4190000,"1m6 x 2m x 9cm":4290000,"1m8 x 2m x 9cm":4690000 },
            discountPercent: 21, category: "bong-ep", slug: "everon",
            keywords: ["bông ép", "everon", "hàn quốc", "thoáng khí", "cao cấp"]
        },
        "seoul": {
            name: "NỆM BÔNG ÉP SEOUL",
            desc: "Nệm bông ép Seoul có độ cứng vừa phải và ít lún. Thiết kế gọn nhẹ giúp bạn dễ di chuyển nệm khi dọn phòng hoặc thay ga giường.",
            img: "https://i.ibb.co/B51cqgnt/Chat-GPT-Image-10-57-49-17-thg-6-2026-1.webp",
            oldPrices: { "1m0 x 2m x 9cm":3200000,"1m2 x 2m x 9cm":3600000,"1m4 x 2m x 9cm":4000000,"1m6 x 2m x 9cm":4400000,"1m8 x 2m x 9cm":4800000 },
            discountPercent: 44, category: "bong-ep", slug: "seoul",
            keywords: ["bông ép", "seoul", "chống xẹp lún", "gọn nhẹ"]
        },
        "karina": {
            name: "NỆM LÒ XO TÚI KARINA",
            desc: "Nệm lò xo túi Karina của Ưu Việt dày 22 cm. Hệ lò xo túi độc lập IPS 2.0 giúp hạn chế rung động khi trở mình.<br><br>Lớp foam ép có tỉ trọng lên đến 85 kg/m³. Áo nệm vải Valize chần foam tạo độ êm cho bề mặt và có hai đường viền quanh thân nệm.<br><br><strong>Bảo hành 10 năm.</strong>",
            img: "https://i.ibb.co/bMpBKPFF/nem-lo-xo-tui-karina-nem-uu-viet.png",
            oldPrices: { "1m0 x 2m x 22cm": 4551000, "1m2 x 2m x 22cm": 5227000, "1m4 x 2m x 22cm": 5805000, "1m6 x 2m x 22cm": 6562000, "1m8 x 2m x 22cm": 7358000, "2m x 2m x 22cm": 8052000 },
            discountPercent: 18, category: "lo-xo-tui", slug: "karina",
            keywords: ["lò xo túi", "karina", "nệm ưu việt", "bảo hành 10 năm"]
        },
        "platinum": {
            name: "NỆM LÒ XO TÚI PLATINUM",
            desc: "Mỗi lò xo của nệm Platinum nằm trong một túi vải riêng, giúp hạn chế tiếng động và rung khi người bên cạnh trở mình. Lớp mút phía trên tạo cảm giác êm và thoáng. Bảo hành lên đến 10 năm.",
            img: "https://i.ibb.co/pjgp9Wbt/Untitled.png",
            oldPrices: { "1m0 x 2m x 22cm":5137000,"1m2 x 2m x 22cm":5916000,"1m4 x 2m x 22cm":6711000,"1m6 x 2m x 22cm":7523000,"1m8 x 2m x 22cm":8432000 },
            discountPercent: 18, category: "lo-xo-tui", slug: "platinum",
            keywords: ["lò xo túi", "platinum", "độc lập", "bảo hành 10 năm", "không tiếng ồn"]
        },
        "elan": {
            name: "NỆM LÒ XO TÚI ELAN",
            desc: "Nệm lò xo túi Elan được cuộn gọn trong hộp để dễ vận chuyển và lắp đặt. Lớp vải phủ thoáng khí cùng các lò xo độc lập giúp hạn chế tiếng động khi trở mình.",
            img: "https://i.ibb.co/FbfcrSsH/7269-dem-lo-xo-tui-cuon-vimatt-elan-1.png",
            oldPrices: { "1m0 x 2m x 22cm":6260000,"1m2 x 2m x 22cm":6520000,"1m4 x 2m x 22cm":6860000,"1m6 x 2m x 22cm":7210000,"1m8 x 2m x 22cm":7780000 },
            discountPercent: 30, category: "lo-xo-tui", slug: "elan",
            keywords: ["lò xo túi", "elan", "cuộn hộp", "êm ái"]
        },
        "celina": {
            name: "NỆM LÒ XO TÚI CELINA",
            desc: "Nệm lò xo túi Celina dày 24 cm, có lớp mút mềm và thoáng ở bề mặt. Các lò xo hoạt động độc lập, giúp hạn chế rung động truyền sang phía người nằm bên cạnh.",
            img: "https://i.ibb.co/gZfzzK6f/a0ec5640-609d-436a-a21c-0b5cb53742b2.jpg",
            oldPrices: { "1m0 x 2m x 24cm":6260000,"1m2 x 2m x 24cm":6520000,"1m4 x 2m x 24cm":6860000,"1m6 x 2m x 24cm":7210000,"1m8 x 2m x 24cm":7780000 },
            discountPercent: 35, category: "lo-xo-tui", slug: "celina",
            keywords: ["lò xo túi", "celina", "độc lập", "sang trọng", "giấc ngủ ngon"]
        },
        "lotus": {
            name: "NỆM CSTH",
            desc: "Nệm cao su tổng hợp có thể nằm cả hai mặt. Hai lớp foam tạo độ êm quanh phần lõi mút ép chắc chắn.<br><br><strong>Cấu tạo 5 lớp</strong> (nằm được 2 mặt):<br><ul style=\"margin:8px 0 12px 20px;list-style:disc;\"><li><strong>Lớp 1:</strong> Vải thoáng khí – mềm mại, thấm hút tốt</li><li><strong>Lớp 2:</strong> Lớp foam – tạo độ êm ái</li><li><strong>Lớp 3:</strong> Lõi mút ép – chắc chắn, nâng đỡ cột sống</li><li><strong>Lớp 4:</strong> Lớp foam – tăng cường thoải mái</li><li><strong>Lớp 5:</strong> Vải thoáng khí – bề mặt êm, dễ chịu</li></ul><br><strong>Bảo hành 10 năm</strong><br><strong>Nằm thử 30 ngày</strong><br><strong>Đổi trả miễn phí</strong> nếu không hài lòng<br><br>Giá bán đã bao gồm phí giao hàng tận nơi tại nội thành Đà Nẵng.",
            img: "https://i.ibb.co/21csQg0p/Chat-GPT-Image-22-18-25-17-thg-7-2026.png",
            images: ["https://i.ibb.co/21csQg0p/Chat-GPT-Image-22-18-25-17-thg-7-2026.png","https://i.ibb.co/LXspK69t/b99a3798-7b51-494e-80f2-5a7cb0f5ceb6.png"],
            oldPrices: {
                "1m0 x 2m x 10cm": 2154000,"1m2 x 2m x 10cm": 2231000,"1m4 x 2m x 10cm": 2308000,"1m6 x 2m x 10cm": 2385000,"1m8 x 2m x 10cm": 2538000,"2m0 x 2m x 10cm": 2723000,"2m2 x 2m x 10cm": 2908000,
                "1m0 x 2m x 15cm": 2492000,"1m2 x 2m x 15cm": 2600000,"1m4 x 2m x 15cm": 2708000,"1m6 x 2m x 15cm": 2815000,"1m8 x 2m x 15cm": 3031000,"2m0 x 2m x 15cm": 3292000,"2m2 x 2m x 15cm": 3554000,
                "1m0 x 2m x 20cm": 2785000,"1m2 x 2m x 20cm": 2938000,"1m4 x 2m x 20cm": 3092000,"1m6 x 2m x 20cm": 3246000,"1m8 x 2m x 20cm": 3508000,"2m0 x 2m x 20cm": 3815000,"2m2 x 2m x 20cm": 4123000
            },
            discountPercent: 35, category: "khuyen-mai", slug: "lotus",
            keywords: ["cao su tổng hợp", "csth", "bảo hành 10 năm", "30 ngày đổi trả", "giao tận nơi"]
        },
        "premium": {
            name: "NỆM LÒ XO TÚI CAO CẤP",
            desc: "Nệm lò xo túi dày 24 cm, có thể nằm cả hai mặt. Các lò xo được bọc riêng để hạn chế tiếng động và rung khi trở mình.<br><br><strong>Cấu tạo 9 lớp</strong> (nằm được 2 mặt):<br><ul style=\"margin:8px 0 12px 20px;list-style:disc;\"><li><strong>Lớp 1:</strong> Vải gấm cao cấp – Mềm mại, sang trọng</li><li><strong>Lớp 2:</strong> Lớp foam – Êm ái, đàn hồi tốt</li><li><strong>Lớp 3:</strong> Lớp bông – Tạo cảm giác dễ chịu, thoáng khí</li><li><strong>Lớp 4:</strong> Vải không dệt – Cách ly, thoáng khí</li><li><strong>Lớp 5:</strong> Khung lò xo túi – Nâng đỡ độc lập, giảm rung lắc</li><li><strong>Lớp 6:</strong> Vải không dệt – Cách ly, bảo vệ lõi</li><li><strong>Lớp 7:</strong> Lớp bông – Gia tăng độ êm ái tối đa</li><li><strong>Lớp 8:</strong> Lớp foam – Đàn hồi, cân bằng cơ thể</li><li><strong>Lớp 9:</strong> Vải gấm cao cấp – Bền đẹp, an toàn cho da</li></ul><br><strong>Bảo hành 10 năm</strong>.<br><strong>Nằm thử 30 ngày</strong> – thoải mái trải nghiệm tại nhà.<br><strong>Đổi trả miễn phí</strong> nếu chưa ưng ý.<br><br>Giá bán đã bao gồm phí giao hàng tận nơi tại nội thành Đà Nẵng.",
            img: "https://i.ibb.co/Pzj7G7NL/4f7ef563ece16dbf34f0.jpg",
            images: ["https://i.ibb.co/Pzj7G7NL/4f7ef563ece16dbf34f0.jpg","https://i.ibb.co/m5LJs5B9/7a2a4fc5-9eda-4f13-8a18-bad94a016a67.jpg"],
            oldPrices: {
                "1m0 x 2m x 24cm": 5806000,"1m2 x 2m x 24cm": 6048000,"1m4 x 2m x 24cm": 6290000,"1m6 x 2m x 24cm": 6532000,"1m8 x 2m x 24cm": 6935000,"2m0 x 2m x 24cm": 7339000
            },
            discountPercent: 38, category: "khuyen-mai", slug: "premium",
            keywords: ["lò xo túi", "cao cấp", "bảo hành 10 năm", "30 ngày đổi trả", "giảm 38%"]
        },
        "du-an-nem": {
            name: "NỆM DỰ ÁN – CHẤT LƯỢNG CHO MỌI CÔNG TRÌNH",
            desc: "<div class=\"project-content\"><div class=\"project-intro\"><i class=\"fas fa-quote-left\" style=\"color:#d63384; margin-right:8px;\"></i> Nệm Lê Gia tư vấn chọn nệm cho khách sạn, khu nghỉ dưỡng và căn hộ dịch vụ theo kích thước giường, số phòng và ngân sách.</div><div class=\"section-block\"><h3><i class=\"fas fa-boxes\"></i> Các dòng nệm cho dự án</h3><ul><li><i class=\"fas fa-check-circle\"></i> <strong>Nệm cao su thiên nhiên</strong> – êm và thoáng khí</li><li><i class=\"fas fa-check-circle\"></i> <strong>Nệm bông ép</strong> – độ cứng vừa phải, hỗ trợ cột sống tốt</li><li><i class=\"fas fa-check-circle\"></i> <strong>Nệm lò xo túi</strong> – lò xo độc lập giúp hạn chế tiếng động và rung</li><li><i class=\"fas fa-check-circle\"></i> <strong>Nệm foam</strong> – nhẹ, gấp gọn, tiện lợi cho nhiều không gian</li></ul></div><div class=\"section-block\"><h3><i class=\"fas fa-medal\"></i> Chất lượng và bảo hành</h3><ul><li><i class=\"fas fa-shield-alt\"></i> Liên hệ để xem thông tin chất liệu và quy cách từng mẫu</li><li><i class=\"fas fa-calendar-check\"></i> Bảo hành chính hãng theo từng dòng sản phẩm</li></ul></div><div class=\"faq-block\"><div class=\"faq-item\"><div class=\"faq-q\"><i class=\"fas fa-question-circle\"></i> Tôi có thể đặt mẫu trước không?</div><div class=\"faq-a\">Có. Bạn có thể đặt một số mẫu để nằm thử trước khi chọn nệm cho toàn bộ dự án.</div></div><div class=\"faq-item\"><div class=\"faq-q\"><i class=\"fas fa-question-circle\"></i> Thời gian giao hàng cho dự án lớn là bao lâu?</div><div class=\"faq-a\">Thông thường từ 3 đến 7 ngày làm việc, tùy số lượng và kích thước nệm.</div></div></div><div class=\"cta-box\"><p>Gửi kích thước và số lượng để được tư vấn thiết kế miễn phí và nhận báo giá.</p><button class=\"btn-hero\" onclick=\"window.location.href='tel:0905513984'\">Gọi 0905 513 984</button></div></div>",
            img: "https://i.ibb.co/fGGDhxYG/Chat-GPT-Image-Jul-29-2026-03-19-31-PM.png",
            oldPrices: {}, discountPercent: 0, category: "du-an", slug: "du-an-nem",
            keywords: ["dự án", "nệm dự án", "khách sạn", "căn hộ", "chung cư"]
        },
        "du-an-changagoi": {
            name: "CHĂN GA GỐI DỰ ÁN – TINH TẾ CHO KHÔNG GIAN NGHỈ DƯỠNG",
            desc: "<div class=\"project-content\"><div class=\"project-intro\"><i class=\"fas fa-quote-left\" style=\"color:#d63384; margin-right:8px;\"></i> Nệm Lê Gia nhận may chăn, ga và gối cho khách sạn, căn hộ và khu nghỉ dưỡng theo chất liệu, màu sắc và kích thước bạn chọn.</div><div class=\"section-block\"><h3><i class=\"fas fa-thumbs-up\"></i> Chất liệu và quy cách</h3><ul><li><i class=\"fas fa-tshirt\"></i> Có các lựa chọn cotton, Tencel và satin</li><li><i class=\"fas fa-palette\"></i> Phối màu theo nội thất từng hạng phòng</li><li><i class=\"fas fa-ruler-combined\"></i> May theo kích thước giường thực tế</li></ul></div><div class=\"section-block\"><h3><i class=\"fas fa-hand-holding-usd\"></i> Báo giá dự án</h3><ul><li><i class=\"fas fa-percent\"></i> Giá sỉ cạnh tranh, chiết khấu theo số lượng</li><li><i class=\"fas fa-gem\"></i> Chính sách hợp tác dài hạn, ưu đãi cho các đối tác thường xuyên</li><li><i class=\"fas fa-award\"></i> Báo giá theo chất liệu và kích thước đặt may</li></ul></div><div class=\"faq-block\"><div class=\"faq-item\"><div class=\"faq-q\"><i class=\"fas fa-question-circle\"></i> Tôi có thể đặt hàng chăn ga gối theo mẫu riêng không?</div><div class=\"faq-a\">Có, chúng tôi nhận sản xuất theo mẫu mã, chất vải và kích thước riêng cho các dự án.</div></div><div class=\"faq-item\"><div class=\"faq-q\"><i class=\"fas fa-question-circle\"></i> Thời gian giao hàng cho dự án chăn ga gối là bao lâu?</div><div class=\"faq-a\">Thông thường từ 5 đến 10 ngày làm việc, tùy số lượng và yêu cầu may đo.</div></div></div><div class=\"cta-box\"><p>Gửi kích thước và số lượng để được tư vấn thiết kế miễn phí và nhận báo giá.</p><button class=\"btn-hero\" onclick=\"window.location.href='tel:0905513984'\">Gọi 0905 513 984</button></div></div>",
            img: "https://i.ibb.co/wZcWMfkr/Chat-GPT-Image-Jul-29-2026-03-20-34-PM.png",
            oldPrices: {}, discountPercent: 0, category: "du-an", slug: "du-an-changagoi",
            keywords: ["chăn ga gối", "dự án", "khách sạn", "bộ sưu tập"]
        },
        "bao-ve-nem": {
            name: "BẢO VỆ NỆM",
            desc: "Tấm bảo vệ nệm thấm hút mồ hôi, giúp hạn chế bụi và vết bẩn trên bề mặt nệm. Bốn góc ôm sát để tấm phủ ít xê dịch và dễ tháo ra khi cần giặt.",
            img: "https://i.ibb.co/QvRr3RVS/5-3.jpg",
            oldPrices: { "1m0 x 2m": 296000,"1m2 x 2m": 312000,"1m4 x 2m": 327000,"1m6 x 2m": 341000,"1m8 x 2m": 356000,"2m0 x 2m": 385000,"2m2 x 2m": 400000 },
            discountPercent: 25, category: "phu-kien", slug: "bao-ve-nem",
            keywords: ["bảo vệ nệm", "phụ kiện", "bảo vệ nệm", "chống bẩn", "thoáng khí"]
        },
        "bao-ve-nem-chong-tham": {
            name: "BẢO VỆ NỆM CHỐNG THẤM",
            desc: "Tấm bảo vệ nệm chống thấm gồm ba lớp. Bề mặt cotton mềm, bên trong có màng chống thấm giúp hạn chế nước ngấm vào nệm. Bạn có thể tháo ra giặt và dùng lại.",
            img: "https://i.ibb.co/sp3gDy4v/62-bao-ve-nem-chong-tham-da-nang.jpg",
            oldPrices: { "1m0 x 2m": 443000,"1m2 x 2m": 457000,"1m4 x 2m": 472000,"1m6 x 2m": 487000,"1m8 x 2m": 501000,"2m0 x 2m": 531000 },
            discountPercent: 25, category: "phu-kien", slug: "bao-ve-nem-chong-tham",
            keywords: ["bảo vệ nệm chống thấm", "chống thấm", "phụ kiện", "chống nước", "chống ẩm mốc"]
        },
        "topper": {
            name: "TOPPER NỆM CAO CẤP",
            desc: "Topper là lớp đệm mỏng đặt trên mặt nệm. Phần gòn microfiber tạo thêm độ êm cho chiếc nệm bạn đang dùng. Hãy chọn topper có chiều rộng và chiều dài bằng mặt nệm.",
            img: "https://i.ibb.co/NgNB0tnR/1126-topper-nem-da-nang.jpg",
            oldPrices: { "1m0 x 2m": 756000,"1m2 x 2m": 771000,"1m4 x 2m": 801000,"1m6 x 2m": 853000,"1m8 x 2m": 935000,"2m0 x 2m": 987000,"2m2 x 2m": 1016000 },
            discountPercent: 25, category: "phu-kien", slug: "topper",
            keywords: ["topper nệm", "đệm bổ sung", "êm ái", "phụ kiện", "nệm cao cấp"]
        }
    };

    const blogDB = [
        {
            id: 1,
            slug: "nam-nem-cung-hay-mem-tot-cho-cot-song",
            title: "Nằm nệm cứng hay mềm tốt cho cột sống?",
            img: "https://i.ibb.co/BH36N924/50c53038-1c73-46fb-89b8-4a6348563986.jpg",
            desc: "Thử nằm nghiêng, nằm ngửa và trở mình để so sánh độ êm và độ nâng đỡ của từng mẫu nệm.",
            content: `
                <p>Để chọn giữa nệm cứng và nệm mềm, hãy thử nằm ở tư thế bạn thường ngủ. Chú ý cảm giác ở vai, lưng và hông khi nằm yên và khi trở mình.</p>
                <h3>1. Nệm quá cứng có tốt không?</h3>
                <p>Nếu vai hoặc hông bị cấn, nhất là khi nằm nghiêng, hãy thử một mẫu êm hơn để so sánh.</p>
                <h3>2. Nệm quá mềm có tốt không?</h3>
                <p>Nếu phần hông lún sâu hoặc bạn thấy khó trở mình, hãy thử thêm một mẫu có bề mặt chắc hơn.</p>
                <h3>3. Cách thử nệm trước khi chọn</h3>
                <p>Khi nằm thử, bạn có thể mang theo chiếc gối thường dùng. Thử nằm ngửa, nằm nghiêng và trở mình trên từng mẫu để cảm nhận sự khác biệt.</p>
                <p>Nếu thường nằm cùng người khác, hãy thử nằm cạnh nhau. Khi một người trở mình, người còn lại có thể cảm nhận độ rung của từng mẫu, chẳng hạn như Platinum và Karina.</p>
                <p>Bạn có thể nằm thử tại showroom Nệm Lê Gia, 123 Bùi Trang Chước, Đà Nẵng.</p>
            `
        },
        {
            id: 2,
            slug: "bi-quyet-ve-sinh-nem-cao-su-luon-nhu-moi",
            title: "Bí quyết vệ sinh nệm cao su luôn như mới",
            img: "https://i.ibb.co/zTvPP7JC/da5ce066-b480-4e73-aa65-dd5c0c978915.jpg",
            desc: "Cách chăm sóc mặt nệm, xử lý vết bẩn và chọn tấm bảo vệ cho nệm cao su.",
            content: `
                <p>Trước khi vệ sinh nệm cao su thiên nhiên, hãy xem hướng dẫn của nhà sản xuất dành cho lõi nệm và áo nệm.</p>
                <h3>1. Vệ sinh hàng tuần</h3>
                <p>Tháo ga giường và dùng chổi mềm hoặc máy hút bụi ở mức nhẹ nếu nhà sản xuất cho phép. Chỉ lật nệm khi mẫu nệm có thể sử dụng cả hai mặt.</p>
                <h3>2. Xử lý vết bẩn cứng đầu</h3>
                <p>Khi làm đổ nước hoặc cà phê, hãy dùng khăn sạch thấm nhẹ. Tránh chà mạnh, đổ nước trực tiếp lên nệm hoặc dùng chất tẩy mạnh. Đợi nệm khô hẳn rồi mới trải ga.</p>
                <h3>3. Dùng tấm bảo vệ nệm</h3>
                <p>Tấm bảo vệ vừa với mặt nệm giúp hạn chế bụi và mồ hôi thấm xuống dưới. Tháo và giặt tấm bảo vệ theo hướng dẫn trên nhãn.</p>
                <p>Gọi 0905 513 984 nếu bạn cần chọn tấm bảo vệ phù hợp với kích thước nệm.</p>
            `
        }
    ];

    const faqDB = [
        { q: "Thời gian giao hàng mất bao lâu?", a: "Tại Đà Nẵng, chúng tôi giao hàng từ 1-2 ngày làm việc. Các tỉnh lân cận từ 2-4 ngày và các tỉnh xa từ 4-7 ngày làm việc." },
        { q: "Tôi có được kiểm tra hàng trước khi thanh toán không?", a: "Có. Với hình thức thanh toán COD (nhận hàng trả tiền), quý khách hoàn toàn được quyền kiểm tra sản phẩm trước khi thanh toán cho nhân viên giao hàng." },
        { q: "Nệm được bảo hành như thế nào?", a: "Nệm lò xo túi được bảo hành 10-12 năm, nệm cao su thiên nhiên bảo hành 2-15 năm tùy hãng. Nệm bông ép bảo hành 2-10 năm. Mọi sản phẩm đều có tem bảo hành chính hãng." },
        { q: "Có được nằm thử nệm không?", a: "Có. Đối với các dòng nệm của Nệm Lê Gia, quý khách được nằm thử 30 ngày. Nếu không hài lòng, chúng tôi hỗ trợ đổi trả miễn phí." },
        { q: "Có những phương thức thanh toán nào?", a: "Chúng tôi hỗ trợ thanh toán khi nhận hàng (COD) và Chuyển khoản ngân hàng." },
        { q: "Nệm Lê Gia có nhận làm dự án không?", a: "Có. Chúng tôi chuyên cung cấp nệm và chăn ga gối cho các dự án khách sạn, resort, căn hộ dịch vụ với giá sỉ cạnh tranh. Vui lòng gọi hotline để được báo giá." }
    ];

    for (let key in productsDB) {
        const prod = productsDB[key];
        if (prod.oldPrices && prod.discountPercent !== undefined && !prod.prices) {
            prod.prices = {};
            for (let sz in prod.oldPrices) {
                prod.prices[sz] = discountedPrice(prod.oldPrices[sz], prod.discountPercent);
            }
        }
    }

    const slugToId = Object.create(null);
    for (let id in productsDB) { slugToId[productsDB[id].slug] = id; }

    const basePath = '';

    const SEO_BASE = 'https://legia.pro.vn';
    function seoImage(url){
      // Only local deployed asset paths become absolute URLs; the preview never exposes data URIs in metadata.
      const mapped=V4_IMAGES[url];
      return typeof mapped==='string'&&mapped.startsWith('/assets/')?SEO_BASE+mapped:url;
    }
    const ROUTE_META = {
        '/': { title: 'Nệm Lê Gia Đà Nẵng | Nệm chính hãng', desc: 'Nệm Lê Gia chuyên cung cấp nệm cao su thiên nhiên, nệm lò xo túi, nệm bông ép chính hãng, giảm giá đến 55%, giao hàng miễn phí tại Đà Nẵng.' },
        '/gioi-thieu': { title: 'Giới thiệu - Nệm Lê Gia', desc: 'Câu chuyện và cam kết chất lượng của Nệm Lê Gia - đơn vị phân phối nệm chính hãng tại Đà Nẵng, giao hàng miễn phí nội thành.' },
        '/tin-tuc': { title: 'Tin tức & Kiến thức - Nệm Lê Gia', desc: 'Bí quyết chọn nệm, chăm sóc sức khỏe giấc ngủ và tin tức mới nhất từ Nệm Lê Gia.' },
        '/hoi-dap': { title: 'Hỏi đáp - Nệm Lê Gia', desc: 'Giải đáp mọi thắc mắc của khách hàng về nệm, giao hàng, bảo hành và thanh toán tại Nệm Lê Gia.' },
        '/gio-hang': { title: 'Giỏ hàng - Nệm Lê Gia', desc: 'Xem giỏ hàng và tiến hành đặt hàng nệm chính hãng tại Nệm Lê Gia.' }
    };
    const SEO_PAGES = {"/":["Nệm Lê Gia Đà Nẵng | Nệm chính hãng, bảng giá theo kích thước","So sánh giá nệm cao su, lò xo túi, bông ép và foam theo kích thước. Nằm thử tại 123 Bùi Trang Chước, Đà Nẵng. Miễn phí giao hàng nội thành Đà Nẵng."],"/gioi-thieu":["Showroom Nệm Lê Gia tại Đà Nẵng | Địa chỉ và chỉ đường","Ghé 123 Bùi Trang Chước, Hòa Xuân, Đà Nẵng để nằm thử và so sánh độ êm của các mẫu nệm. Nệm Lê Gia tư vấn qua điện thoại từ 8h đến 21h."],"/tin-tuc":["Cách chọn và vệ sinh nệm | Nệm Lê Gia","Tìm hiểu cách thử độ cứng của nệm theo tư thế nằm, chăm sóc nệm cao su và xử lý vết bẩn trên bề mặt."],"/danh-muc/cao-su-thien-nhien":["Nệm cao su thiên nhiên tại Đà Nẵng | Nệm Lê Gia","So sánh nệm cao su thiên nhiên Vạn Thành, Đồng Phú, Liên Á, Thắng Lợi và PNG. Xem giá theo kích thước giường và độ dày nệm."],"/danh-muc/cao-su-tong-hop":["Nệm cao su tổng hợp và nệm foam Đà Nẵng | Nệm Lê Gia","Xem giá nệm cao su tổng hợp Thắng Lợi, Diamond và nệm foam Comfort. Chọn kích thước và độ dày phù hợp với khung giường."],"/danh-muc/bong-ep":["Nệm bông ép Everon và Seoul tại Đà Nẵng | Nệm Lê Gia","So sánh nệm bông ép Everon và Seoul theo độ cứng, kích thước và giá bán. Ghé showroom Nệm Lê Gia tại Đà Nẵng để nằm thử."],"/danh-muc/lo-xo-tui":["Nệm lò xo túi tại Đà Nẵng | Bảng giá Nệm Lê Gia","Xem đặc điểm và giá nệm lò xo túi Karina, Platinum, Elan và Celina. So sánh độ dày, kích thước và khả năng hạn chế rung khi trở mình."],"/danh-muc/phu-kien":["Topper và tấm bảo vệ nệm tại Đà Nẵng | Nệm Lê Gia","Chọn topper tăng độ êm, tấm bảo vệ nệm hoặc tấm chống thấm. Xem giá từng loại theo chiều rộng và chiều dài nệm."],"/danh-muc/khuyen-mai":["Khuyến mãi nệm tại Đà Nẵng | Nệm Lê Gia","Xem giá niêm yết và giá ưu đãi của nệm cao su tổng hợp và nệm lò xo túi. Chọn kích thước để xem số tiền cần thanh toán."],"/danh-muc/du-an":["Nệm và chăn ga gối khách sạn tại Đà Nẵng | Nệm Lê Gia","Tìm hiểu cách chọn nệm, chăn ga gối cho khách sạn, căn hộ dịch vụ và khu nghỉ dưỡng. Liên hệ Nệm Lê Gia để nhận báo giá theo số lượng."],"/du-an/du-an-nem":["Nệm cho khách sạn và căn hộ dịch vụ | Nệm Lê Gia","Tư vấn chọn nệm theo kích thước giường, độ êm và ngân sách của từng hạng phòng. Liên hệ Nệm Lê Gia Đà Nẵng để nhận báo giá dự án."],"/du-an/du-an-changagoi":["Chăn ga gối khách sạn may theo yêu cầu | Nệm Lê Gia","Đặt may chăn ga gối cho khách sạn, căn hộ và khu nghỉ dưỡng. Gửi kích thước, chất liệu và số lượng để nhận báo giá từ Nệm Lê Gia."],"/phu-kien/bao-ve-nem-chong-tham":["Tấm bảo vệ nệm chống thấm | Nệm Lê Gia Đà Nẵng","Tấm bảo vệ nệm chống thấm gồm ba lớp. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/phu-kien/topper":["Topper nệm cao cấp | Nệm Lê Gia Đà Nẵng","Topper là lớp đệm mỏng đặt trên mặt nệm. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/phu-kien/bao-ve-nem":["Tấm bảo vệ nệm | Nệm Lê Gia Đà Nẵng","Tấm bảo vệ nệm thấm hút mồ hôi, giúp hạn chế bụi và vết bẩn trên bề mặt nệm. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/bong-ep/everon":["Nệm bông ép Everon | Nệm Lê Gia Đà Nẵng","Nệm bông ép Everon của Hàn Quốc có lõi bông ép mật độ cao, độ cứng vừa phải và bề mặt thoáng. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/bong-ep/seoul":["Nệm bông ép Seoul | Nệm Lê Gia Đà Nẵng","Nệm bông ép Seoul có độ cứng vừa phải và ít lún. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/lo-xo-tui/elan":["Nệm lò xo túi Elan | Nệm Lê Gia Đà Nẵng","Nệm lò xo túi Elan được cuộn gọn trong hộp để dễ vận chuyển và lắp đặt. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/lo-xo-tui/celina":["Nệm lò xo túi Celina | Nệm Lê Gia Đà Nẵng","Nệm lò xo túi Celina dày 24 cm, có lớp mút mềm và thoáng ở bề mặt. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/lo-xo-tui/platinum":["Nệm lò xo túi Platinum | Nệm Lê Gia Đà Nẵng","Mỗi lò xo của nệm Platinum nằm trong một túi vải riêng, giúp hạn chế tiếng động và rung khi người bên cạnh trở mình. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/lo-xo-tui/karina":["Nệm lò xo túi Karina | Nệm Lê Gia Đà Nẵng","Nệm lò xo túi Karina của Ưu Việt dày 22 cm. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/cao-su-thien-nhien/dong-phu":["Nệm cao su thiên nhiên Đồng Phú Friendly | Nệm Lê Gia Đà Nẵng","Nệm Đồng Phú Friendly có bề mặt mềm và thoáng khí. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/cao-su-thien-nhien/van-thanh":["Nệm cao su thiên nhiên Vạn Thành | Nệm Lê Gia Đà Nẵng","Nệm cao su thiên nhiên Vạn Thành có bề mặt thoáng khí và độ đàn hồi cao. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/cao-su-thien-nhien/png":["Nệm cao su thiên nhiên PNG | Nệm Lê Gia Đà Nẵng","Nệm cao su thiên nhiên PNG dày 10 cm, có hai kích thước 160 × 200 cm và 180 × 200 cm. Xem giá sau khi giảm 25% tại Nệm Lê Gia Đà Nẵng."],"/cao-su-thien-nhien/thang-loi":["Nệm cao su thiên nhiên Thắng Lợi | Nệm Lê Gia Đà Nẵng","Nệm cao su thiên nhiên Thắng Lợi có độ cứng vừa phải. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/cao-su-thien-nhien/lien-a":["Nệm cao su thiên nhiên Liên Á Classic | Nệm Lê Gia Đà Nẵng","Liên Á Classic sử dụng 100% mủ cao su tự nhiên. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/cao-su-tong-hop/diamond":["Nệm cao su tổng hợp Diamond | Nệm Lê Gia Đà Nẵng","Nệm cao su tổng hợp Diamond có bề mặt êm và phần lõi đàn hồi. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/cao-su-tong-hop/comfort":["Nệm foam cao cấp Comfort | Nệm Lê Gia Đà Nẵng","Nệm Comfort có lõi foam ép tỉ trọng cao giúp phân tán trọng lượng cơ thể. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/cao-su-tong-hop/csn-thang-loi":["Nệm cao su tổng hợp CSN Thắng Lợi | Nệm Lê Gia Đà Nẵng","Nệm cao su tổng hợp CSN Thắng Lợi có độ cứng vừa phải, lõi đặc và bề mặt dễ vệ sinh. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/khuyen-mai/lotus":["Nệm cao su tổng hợp hai mặt | Nệm Lê Gia Đà Nẵng","Nệm cao su tổng hợp có thể nằm cả hai mặt. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."],"/khuyen-mai/premium":["Nệm lò xo túi cao cấp hai mặt | Nệm Lê Gia Đà Nẵng","Nệm lò xo túi dày 24 cm, có thể nằm cả hai mặt. Xem kích thước và giá bán tại Nệm Lê Gia Đà Nẵng."]};
    const SEO_BRANDS = {"van-thanh":"Vạn Thành","dong-phu":"Đồng Phú","lien-a":"Liên Á","thang-loi":"Thắng Lợi","csn-thang-loi":"Thắng Lợi","png":"PNG","everon":"Everon","karina":"Ưu Việt"};
    const SEO_NAMES = {"van-thanh":"Nệm cao su thiên nhiên Vạn Thành","dong-phu":"Nệm cao su thiên nhiên Đồng Phú Friendly","lien-a":"Nệm cao su thiên nhiên Liên Á Classic","thang-loi":"Nệm cao su thiên nhiên Thắng Lợi","png":"Nệm cao su thiên nhiên PNG","csn-thang-loi":"Nệm cao su tổng hợp CSN Thắng Lợi","diamond":"Nệm cao su tổng hợp Diamond","comfort":"Nệm foam cao cấp Comfort","everon":"Nệm bông ép Everon","seoul":"Nệm bông ép Seoul","karina":"Nệm lò xo túi Karina","platinum":"Nệm lò xo túi Platinum","elan":"Nệm lò xo túi Elan","celina":"Nệm lò xo túi Celina","lotus":"Nệm cao su tổng hợp hai mặt","premium":"Nệm lò xo túi cao cấp hai mặt","bao-ve-nem":"Tấm bảo vệ nệm","bao-ve-nem-chong-tham":"Tấm bảo vệ nệm chống thấm","topper":"Topper nệm cao cấp"};
    function updateMeta(title, description, path) {
        const page = SEO_PAGES[canonicalPath(path).replace(/\/$/,'') || '/'];
        if (page) [title,description] = page;
        document.title = title;
        const descEl = document.getElementById('metaDescription');
        if (descEl && description) descEl.setAttribute('content', description);
        const ogT = document.querySelector('meta[property="og:title"]');
        if (ogT) ogT.setAttribute('content', title);
        document.querySelector('meta[name="twitter:title"]').content=title;
        const ogD = document.querySelector('meta[property="og:description"]');
        if (ogD && description) ogD.setAttribute('content', description);
        if(description)document.querySelector('meta[name="twitter:description"]').content=description;
        const ogU = document.querySelector('meta[property="og:url"]');
        if (ogU) ogU.setAttribute('content', SEO_BASE + canonicalPath(path));
        let canonical = document.querySelector('link[rel="canonical"]');
        if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical);}
        canonical.setAttribute('href', SEO_BASE + canonicalPath(path));
    }

    function canonicalPath(path){const clean=(path||'/').split('?')[0].replace(/\/+$/,'');return clean?clean+'/':'/';}
    function siteHref(path) { const parts=path.split('?');return !LIVE?'#'+path:canonicalPath(parts[0])+(parts[1]?'?'+parts[1]:''); }
    function routeSize() {
        return new URLSearchParams(LIVE || !location.hash ? location.search : (location.hash.split('?')[1]||'')).get('size');
    }
    function productPath(id,size) {
        const p=productsDB[id];
        return '/'+p.category+'/'+p.slug+(size && Object.prototype.hasOwnProperty.call(p.prices||{},size)?'?size='+encodeURIComponent(size):'');
    }
    function updateSocialImage(url){
        const image=seoImage(url);
        document.querySelector('meta[property="og:image"]').content=image;
        document.querySelector('meta[name="twitter:image"]').content=image;
    }
    function resetPageSchema() {
        ['dynamic-product-schema','article-schema','breadcrumb-schema','collection-schema'].forEach(id=>document.getElementById(id)?.remove());
        updateSocialImage('https://i.ibb.co/pjgp9Wbt/Untitled.png'); document.querySelector('meta[property="og:type"]').content='website';
    }
    function putSchema(id,value){document.getElementById(id)?.remove();const tag=document.createElement('script');tag.id=id;tag.type='application/ld+json';tag.textContent=JSON.stringify(value);document.head.appendChild(tag);}
    function setBreadcrumb(entries){putSchema('breadcrumb-schema',{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:entries.map((e,i)=>({'@type':'ListItem',position:i+1,name:e[0],item:SEO_BASE+canonicalPath(e[1])}))});}
    function pageTracking() {
        if(!LIVE) return;
        gtag('set',{page_location:SEO_BASE+canonicalPath(getCleanPath()),page_title:document.title});
        gtag('event','page_view',{page_title:document.title,page_location:SEO_BASE+canonicalPath(getCleanPath())});
        if(marketingAllowed&&typeof fbq!=='undefined') fbq('track','PageView');
    }
    function getCleanPath() {
        if(!LIVE) return (location.hash.startsWith('#/')?location.hash.slice(1).split('?')[0]:document.querySelector('meta[name="legia-route"]')?.content||'/').replace(/\/$/,'')||'/';
        let fullPath = window.location.pathname;
        if (basePath && fullPath.startsWith(basePath)) { fullPath = fullPath.substring(basePath.length); }
        if (fullPath === '' || fullPath === '/') return '/';
        return fullPath.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
    }

    let currentProductId = "platinum";
    let currentSize = "1m6 x 2m x 22cm";
    let currentQuantity = 1;
    let currentImageIndex = 0;

    function ecommerceItem(id,size,price,quantity=1){const p=productsDB[id];return {item_id:id,item_name:p?.name||id,item_category:p?.category||'',item_variant:size||'',price,quantity};}
    function trackViewContent(productId) {
        const p=productsDB[productId];if(!p||!currentSize||!Object.prototype.hasOwnProperty.call(p.prices||{},currentSize))return;
        const price=p.prices[currentSize];
        gtag('event','view_item',{currency:'VND',value:price,items:[ecommerceItem(productId,currentSize,price)]});
        if(marketingAllowed&&typeof fbq!=='undefined')fbq('track','ViewContent',{content_name:p.name,content_category:p.category,content_ids:[productId],content_type:'product',value:price,currency:'VND'});
    }
    function trackAddToCart(productId,size,quantity,price){
        gtag('event','add_to_cart',{currency:'VND',value:price*quantity,items:[ecommerceItem(productId,size,price,quantity)]});
        const p=productsDB[productId];if(marketingAllowed&&typeof fbq!=='undefined')fbq('track','AddToCart',{content_name:p.name,content_category:p.category,content_ids:[productId],content_type:'product',value:price*quantity,currency:'VND'});
    }
    function trackInitiateCheckout(cartItems,total){
        gtag('event','begin_checkout',{currency:'VND',value:total,items:cartItems.map(i=>ecommerceItem(i.id,i.size,i.price,i.quantity))});
        if(marketingAllowed&&typeof fbq!=='undefined')fbq('track','InitiateCheckout',{value:total,currency:'VND',num_items:cartItems.reduce((n,i)=>n+i.quantity,0),content_ids:cartItems.map(i=>i.id)});
    }
    function trackPurchase(orderId,total,cartItems){
        if(!LIVE)return;
        gtag('event','generate_lead',{currency:'VND',value:total});
        if(marketingAllowed&&typeof fbq!=='undefined')fbq('track','Lead',{value:total,currency:'VND'});
    }

    function stopSlide() { homeGallery.stop(); }

    const RECENT_KEY=LIVE?'legia-recent-v1':'legia-preview-recent-v1';
    let recentViews=[];
    try{const saved=JSON.parse(localStorage.getItem(RECENT_KEY)||'[]');if(Array.isArray(saved))recentViews=saved.filter(x=>x&&typeof x.id==='string'&&Object.prototype.hasOwnProperty.call(productsDB,x.id)&&Object.prototype.hasOwnProperty.call(productsDB[x.id].prices||{},x.size)).slice(0,4);}catch(e){}
    function rememberRecent(id,size){
      if(!Object.prototype.hasOwnProperty.call(productsDB[id]?.prices||{},size))return;
      recentViews=[{id,size},...recentViews.filter(x=>x.id!==id)].slice(0,4);
      try{localStorage.setItem(RECENT_KEY,JSON.stringify(recentViews));}catch(e){}
    }
    function renderRecent(){
      const section=document.getElementById('recentSection');section.hidden=!recentViews.length;
      document.getElementById('recentGrid').innerHTML=recentViews.map(({id,size})=>{const p=productsDB[id];return `<a class="v41-recent-card" href="${siteHref(productPath(id,size))}" data-v21-open="${id}" data-variant="${size}"><img src="${displayThumb(p.img)}" width="200" height="150" alt="" loading="lazy" decoding="async"><strong>${p.name}</strong><small>${size}</small><strong>${formatPrice(p.prices[size])}</strong></a>`;}).join('');
    }
    document.getElementById('clearRecent').addEventListener('click',()=>{recentViews=[];try{localStorage.removeItem(RECENT_KEY);}catch(e){}renderRecent();});
    const SAVED_KEY=LIVE?'legia-saved-v1':'legia-preview-saved-v1';
    function readSaved(){try{const data=JSON.parse(localStorage.getItem(SAVED_KEY)||'[]');return Array.isArray(data)?data.filter(x=>x&&typeof x.id==='string'&&typeof x.size==='string'&&Object.prototype.hasOwnProperty.call(productsDB,x.id)&&Object.prototype.hasOwnProperty.call(productsDB[x.id].prices||{},x.size)).slice(0,20):[];}catch(e){return [];}}
    let savedVariants=readSaved();
    function isSaved(id,size){return savedVariants.some(x=>x.id===id&&x.size===size);}
    function refreshSavedButton(){const b=document.getElementById('v52Save');if(!b)return;const active=isSaved(currentProductId,currentSize);b.setAttribute('aria-pressed',String(active));b.textContent=active?'✓ Đã lưu':'♡ Lưu sản phẩm';}
    function persistSaved(next){try{localStorage.setItem(SAVED_KEY,JSON.stringify(next));savedVariants=next;return true;}catch(e){showToast('Không thể lưu trên trình duyệt này.',true);return false;}}
    function renderSaved(){const section=document.getElementById('savedSection');section.hidden=!savedVariants.length;document.getElementById('savedGrid').innerHTML=savedVariants.map(({id,size},index)=>{const p=productsDB[id];return `<div class="v52-saved-item"><a class="v41-recent-card" href="${siteHref(productPath(id,size))}" data-v21-open="${id}" data-variant="${size}"><img src="${displayThumb(p.img)}" width="200" height="150" alt="" loading="lazy" decoding="async"><strong>${p.name}</strong><small>${size}</small><strong>${formatPrice(p.prices[size])}</strong></a><button class="v52-remove" type="button" data-saved-index="${index}" aria-label="Bỏ lưu ${p.name}, ${size}">Bỏ lưu</button></div>`;}).join('');}
    document.getElementById('savedGrid').addEventListener('click',e=>{const b=e.target.closest('[data-saved-index]');if(!b)return;const index=Number(b.dataset.savedIndex);if(persistSaved(savedVariants.filter((_,i)=>i!==index))){renderSaved();refreshSavedButton();document.querySelector('#savedGrid .v52-remove')?.focus();showToast('Đã bỏ lưu sản phẩm.');}});
    window.addEventListener('storage',e=>{if(e.key===SAVED_KEY||e.key===null){savedVariants=readSaved();renderSaved();refreshSavedButton();}});
    function toggleSavedVariant(){const id=currentProductId,size=currentSize;if(!Object.prototype.hasOwnProperty.call(productsDB[id]?.prices||{},size))return;const exists=isSaved(id,size);if(!exists&&savedVariants.length>=20){showToast('Đã lưu tối đa 20 lựa chọn. Hãy bỏ lưu một sản phẩm trước.',true);return;}if(persistSaved(exists?savedVariants.filter(x=>x.id!==id||x.size!==size):[{id,size},...savedVariants])){refreshSavedButton();renderSaved();showToast(exists?'Đã bỏ lưu sản phẩm.':'Đã lưu. Xem lại ở trang chủ.');}}
    async function shareVariant(){const link=new URL(siteHref(productPath(currentProductId,currentSize)),location.href).href;try{if(!navigator.clipboard?.writeText)throw Error('clipboard unavailable');await navigator.clipboard.writeText(link);showToast('Đã sao chép liên kết sản phẩm.');}catch(e){const dialog=document.getElementById('v52ShareDialog'),input=document.getElementById('v52ShareUrl');input.value=link;dialog.showModal();input.focus();input.select();}}
    // Display labels only. Keep the catalogue, variant keys and order data intact.
    function displayProductName(p,short=false){
        if(!p)return '';
        let name=p.name.replace(/^NỆM CSTN /,'Nệm cao su thiên nhiên ')
            .replace(/^NỆM CSTH$/,'Nệm cao su tổng hợp')
            .replace(/^NỆM CAO SU TỔNG HỢP /,'Nệm cao su tổng hợp ')
            .replace(/^NỆM FOAM CAO CẤP /,'Nệm foam cao cấp ')
            .replace(/^NỆM BÔNG ÉP /,'Nệm bông ép ')
            .replace(/^NỆM LÒ XO TÚI /,'Nệm lò xo túi ')
            .replace('CAO CẤP','cao cấp')
            .replace('BẢO VỆ NỆM','Bảo vệ nệm').replace('CHỐNG THẤM','chống thấm')
            .replace('TOPPER NỆM','Topper nệm')
            .replace('NỆM DỰ ÁN – CHẤT LƯỢNG CHO MỌI CÔNG TRÌNH','Nệm dự án – Chất lượng cho mọi công trình')
            .replace('CHĂN GA GỐI DỰ ÁN – TINH TẾ CHO KHÔNG GIAN NGHỈ DƯỠNG','Chăn ga gối dự án – Tinh tế cho không gian nghỉ dưỡng')
            .replace(/\p{Lu}{2,}/gu,word=>['PNG','CSN'].includes(word)?word:word[0]+word.slice(1).toLowerCase());
        if(short&&p.category!=='khuyen-mai'){
            name=name.replace(/^Nệm (cao su thiên nhiên|cao su tổng hợp|bông ép|lò xo túi) /,'').replace(' (Hàn Quốc)','');
        }
        return name;
    }
// Keep the same filter controls and event listeners across routes.
const filterBar61=(()=>{
 const id=s=>document.getElementById(s), filters=id('advancedFilters'),title=id('productListTitle');
 const mobile=matchMedia('(max-width:768px)'), toggle=document.createElement('button');
 toggle.id='moreFilters61';toggle.type='button';toggle.setAttribute('aria-controls',filters.id);
 toggle.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h4m5 0h9M3 17h10m5 0h3"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/></svg><span>Bộ lọc</span><i class="fas fa-chevron-down" aria-hidden="true"></i>';
 title.after(toggle);
 let expanded=false;
 function update(){
   const home=!id('catalogueFilters'),compact=mobile.matches&&home;
   title.parentElement.classList.toggle('lg-list',home);
   toggle.hidden=!compact;
   toggle.setAttribute('aria-expanded',String(!compact||expanded));
   filters.classList.toggle('lg-fold',compact&&!expanded);
   const count=[...filters.querySelectorAll('select')].filter(s=>s.value).length;
   toggle.querySelector('span').textContent=count?'Bộ lọc ('+count+')':'Bộ lọc';
   toggle.classList.toggle('applied',count>0);
 }
 toggle.onclick=()=>{expanded=!expanded;update()};
 filters.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!toggle.hidden&&expanded){expanded=false;update();toggle.focus()}
 });
 if(mobile.addEventListener)mobile.addEventListener('change',update);else mobile.addListener(update);
 update();return update;
})();
function contactBar61(){
 const bubble='<path d="M6 19 3 21l.9-4A10 10 0 1 1 6 19Z"/>';
 const shapes={
  stickyCartBtn:'<path d="M2 3h3l3 12h11l3-9H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
  stickyZaloBtn:bubble+'<path d="M9 8.5h6l-6 7h6"/>',
  stickyMessengerBtn:bubble+'<path d="m6.5 14 4.2-4.7 3 2.4L18 9l-4 5-3.3-2.5Z" fill="currentColor" stroke-width=".7"/>',
  stickyCallBtn:'<path d="M4 3h4l2 5-2.4 2.3a16 16 0 0 0 6.1 6.1L16 14l5 2v4c0 1-1 2-2 2C10 21 3 14 2 5c0-1 1-2 2-2Z"/>',
  lgTop61:'<path d="M5 5h14M12 21V9m-6 6 6-6 6 6"/>'
 };
 const btn=document.createElement('button');
 btn.type='button';btn.id='lgTop61';btn.className='btn-sticky';btn.setAttribute('aria-label','Lên đầu trang');
 btn.innerHTML='<i></i>Lên đầu';document.querySelector('.sticky-buttons').append(btn);
 btn.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 for(const [id,shape] of Object.entries(shapes)){
    const el=document.getElementById(id).querySelector('i,.v60-zalo-mark');
    el.outerHTML='<svg aria-hidden="true" viewBox="0 0 24 24">'+shape+'</svg>';
 }
}
contactBar61();

// Advisory only. Leave original policy text, payment options and quantities intact.
function orderNote61(total,items){
 const notes=[];
 if(total>=50000000)notes.push('Đơn từ 50 triệu đồng, vui lòng xác nhận với cửa hàng trước khi chọn thanh toán khi nhận hàng (COD).');
 const qty=items.reduce((n,i)=>n+(productsDB[i.id]?.category==='khuyen-mai'?i.quantity:0),0);
 if(qty>5)notes.push('Đơn có hơn 5 sản phẩm khuyến mãi. Vui lòng liên hệ để thỏa thuận số lượng với cửa hàng.');
 return notes.length?'<div class="order-note61">'+notes.join('<br>')+' <a href="tel:0905513984">Gọi tư vấn</a></div>':'';
}
function showNote61(form,total,items){
 const payments=document.querySelector('#'+form+' .payment-methods');
 let note=payments.nextElementSibling;
 if(!note||!note.classList.contains('notice61')){
    note=document.createElement('div');note.className='notice61';note.setAttribute('role','status');payments.after(note);
 }
 note.innerHTML=orderNote61(total,items);
}

    // Move the original controls so their listeners survive SPA navigation.
    function catalogueLayout(compact){
        const byId=id=>document.getElementById(id);
        const tabs=byId('filterSection'),advanced=byId('advancedFilters'),count=byId('resultCount');
        const head=byId('productListTitle').parentElement,guide=document.querySelector('.v21-guide');
        let panel=byId('catalogueFilters');
        if(compact){
            if(!panel){
                panel=document.createElement('details');
                panel.id='catalogueFilters';
                panel.className='choose';
                panel.innerHTML='<summary><span><i class="fas fa-search" aria-hidden="true"></i>Danh mục và bộ lọc</span><i class="fas fa-chevron-down" aria-hidden="true"></i></summary>';
                advanced.before(panel);
                panel.append(tabs,advanced);
                head.prepend(count);
                byId('productGrid').after(guide);
            }
            panel.open=false;
        }else if(panel){
            head.before(guide,tabs);
            panel.before(count,advanced);
            panel.remove();
        }
        filterBar61();
    }
    function renderHomeView(skipHero=false) {
        catalogueLayout(skipHero);
        renderRecent();renderSaved();
        document.body.classList.remove('v22-category-view');
        document.getElementById('categoryIntro').hidden=true;
        if(!skipHero)renderFlashSale();
        document.getElementById("notFoundView").style.display = "none";
        document.getElementById("homeView").style.display = "block";
        document.getElementById("detailView").style.display = "none";
        document.getElementById("cartView").style.display = "none";
        document.getElementById("aboutView").style.display = "none";
        document.getElementById("blogView").style.display = "none";
        document.getElementById("blogDetailView").style.display = "none";
        document.getElementById("faqView").style.display = "none";
        if(skipHero)stopSlide();else homeGallery.start();
    }
    function renderCategoryView(cat){
        if(!Object.prototype.hasOwnProperty.call(categoryLabels,cat)){renderNotFoundView();return;}
        renderHomeView(true);document.body.classList.add('v22-category-view');
        currentFilter=cat;currentSearch=null;resetAdvanced();searchInput.value='';suggestionsBox.classList.remove('active');
        document.querySelectorAll('.filter-btn').forEach(b=>{const selected=b.dataset.filter===cat;b.classList.toggle('active',selected);b.setAttribute('aria-selected',selected);});
        const name=categoryLabel(cat);document.getElementById('categoryIntro').hidden=false;
        document.getElementById('categoryTitle').textContent=['cao-su-thien-nhien','cao-su-tong-hop','bong-ep','lo-xo-tui'].includes(cat)?'Nệm '+name.toLowerCase():name;
        const desc='Khám phá '+name.toLowerCase()+' tại Nệm Lê Gia, Đà Nẵng. Xem sản phẩm, kích thước, giá và ưu đãi theo bảng giá hiện hành.';
        document.getElementById('categoryDesc').textContent=({
            'du-an':'Nệm và chăn ga gối cho khách sạn, căn hộ và khu nghỉ dưỡng.',
            'phu-kien':'Chọn phụ kiện theo kích thước nệm của bạn.',
            'khuyen-mai':'Xem giá ưu đãi theo từng kích thước nệm.'
        })[cat]||'So sánh độ dày, kích thước và giá bán của từng mẫu nệm.';
        updateMeta(name+' Đà Nẵng - Nệm Lê Gia',desc,'/danh-muc/'+cat);renderFilteredProducts();
        setBreadcrumb([['Trang chủ','/'],[name,'/danh-muc/'+cat]]);
        putSchema('collection-schema',{'@context':'https://schema.org','@type':'ItemList',itemListElement:Object.entries(productsDB).filter(([id,p])=>p.category===cat).map(([id,p],i)=>({'@type':'ListItem',position:i+1,name:p.name,url:SEO_BASE+canonicalPath(productPath(id))}))});
        window.scrollTo({top:0,behavior:'auto'});
    }
    function renderAboutView() {
        // External map is loaded only when requested.
        stopSlide();
        document.getElementById("notFoundView").style.display = "none";
        document.getElementById("homeView").style.display = "none";
        document.getElementById("detailView").style.display = "none";
        document.getElementById("cartView").style.display = "none";
        document.getElementById("aboutView").style.display = "block";
        document.getElementById("blogView").style.display = "none";
        document.getElementById("blogDetailView").style.display = "none";
        document.getElementById("faqView").style.display = "none";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function renderBlogView() {
        stopSlide();
        document.getElementById("notFoundView").style.display = "none";
        document.getElementById("homeView").style.display = "none";
        document.getElementById("detailView").style.display = "none";
        document.getElementById("cartView").style.display = "none";
        document.getElementById("aboutView").style.display = "none";
        document.getElementById("blogView").style.display = "block";
        document.getElementById("blogDetailView").style.display = "none";
        document.getElementById("faqView").style.display = "none";
        
        const container = document.getElementById('blogListContainer');
        container.innerHTML = blogDB.map(post => `
            <a href="${siteHref('/tin-tuc/'+post.slug)}" class="blog-card" style="text-decoration:none; color:inherit;" onclick="if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault(); navigateTo('/tin-tuc/${post.slug}', '${post.title.replace(/'/g, "\\'")}', { type: 'blog-detail', blogId: ${post.id} });">
                <img src="${displayImage(post.img)}" alt="${post.title}" loading="lazy" decoding="async" width="600" height="450">
                <div class="blog-card-content">
                    <div class="blog-card-title">${post.title}</div>
                    <div class="blog-card-desc">${post.desc}</div>
                </div>
            </a>
        `).join('');
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function renderBlogDetailView(blogId) {
        stopSlide();
        document.getElementById("notFoundView").style.display = "none";
        document.getElementById("homeView").style.display = "none";
        document.getElementById("detailView").style.display = "none";
        document.getElementById("cartView").style.display = "none";
        document.getElementById("aboutView").style.display = "none";
        document.getElementById("blogView").style.display = "none";
        document.getElementById("blogDetailView").style.display = "block";
        document.getElementById("faqView").style.display = "none";
        
        const post = blogDB.find(p => p.id === blogId);
        if (post) {
            document.getElementById('blogDetailContent').innerHTML = `
                <h1 class="blog-detail-title">${post.title}</h1>
                <div class="blog-detail-meta"><i class="far fa-calendar-alt"></i> Đăng ngày: 10/10/2026 | <i class="far fa-user"></i> Bởi: Nệm Lê Gia</div>
                <div class="blog-detail-content">
                    <img src="${displayImage(post.img)}" alt="${post.title}">
                    ${post.content}
                </div>
            `;
            const oldArticle = document.getElementById('article-schema');
            if (oldArticle) oldArticle.remove();
            const articleSchema = {
                "@context": "https://schema.org",
                "@type": "Article",
                "headline": post.title,
                "image": [seoImage(post.img)],
                "datePublished": "2026-10-10T00:00:00+07:00",
                "dateModified": "2026-10-10T00:00:00+07:00",
                "author": { "@type": "Organization", "name": "Nệm Lê Gia", "url": "https://legia.pro.vn/" },
                "publisher": { "@type": "Organization", "name": "Nệm Lê Gia", "logo": { "@type": "ImageObject", "url": new URL("/assets/brand/nem-le-gia.webp",location.origin).href } },
                "description": post.desc
            };
            const script = document.createElement('script');
            script.type = 'application/ld+json';
            script.id = 'article-schema';
            script.textContent = JSON.stringify(articleSchema);
            document.head.appendChild(script);
            updateMeta(`${post.title} - Nệm Lê Gia`, post.desc, `/tin-tuc/${post.slug}`);
            updateSocialImage(post.img);document.querySelector('meta[property="og:type"]').content="article";
            setBreadcrumb([['Trang chủ','/'],['Tin tức','/tin-tuc'],[post.title,'/tin-tuc/'+post.slug]]);
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function renderFaqView() {
        stopSlide();
        document.getElementById("notFoundView").style.display = "none";
        document.getElementById("homeView").style.display = "none";
        document.getElementById("detailView").style.display = "none";
        document.getElementById("cartView").style.display = "none";
        document.getElementById("aboutView").style.display = "none";
        document.getElementById("blogView").style.display = "none";
        document.getElementById("blogDetailView").style.display = "none";
        document.getElementById("faqView").style.display = "block";
        
        const container = document.getElementById('faqListContainer');
        container.innerHTML = faqDB.map((faq, index) => `
            <div class="faq-item">
                <div class="faq-question" onclick="toggleFaq(this)">
                    <span>${faq.q}</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer">${faq.a}</div>
            </div>
        `).join('');
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    window.toggleFaq = function(element) {
        const item = element.parentElement;
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
        if (!isActive) { item.classList.add('active'); }
    };

    // Xử lý view 404 & SEO cho Github Pages
    function renderNotFoundView() {
        stopSlide();
        document.getElementById("homeView").style.display = "none";
        document.getElementById("detailView").style.display = "none";
        document.getElementById("cartView").style.display = "none";
        document.getElementById("aboutView").style.display = "none";
        document.getElementById("blogView").style.display = "none";
        document.getElementById("blogDetailView").style.display = "none";
        document.getElementById("faqView").style.display = "none";
        document.getElementById("notFoundView").style.display = "flex";
        
        let robotsMeta = document.querySelector('meta[name="robots"]');
        if (!robotsMeta) {
            robotsMeta = document.createElement('meta');
            robotsMeta.name = 'robots';
            document.head.appendChild(robotsMeta);
        }
        robotsMeta.content = LIVE?'noindex, follow':'noindex, nofollow';
        document.querySelector('link[rel="canonical"]')?.remove();
        document.title = 'Không tìm thấy trang - Nệm Lê Gia';
        document.querySelector('meta[property="og:title"]').content=document.title;
        const desc='Trang bạn tìm không tồn tại. Hãy quay lại trang chủ hoặc tìm sản phẩm.';
        document.getElementById('metaDescription').content=desc;
        document.querySelector('meta[property="og:description"]').content=desc;
        document.querySelector('meta[property="og:url"]').content=SEO_BASE+canonicalPath(getCleanPath());
        document.querySelector('meta[name="twitter:title"]').content=document.title;
        document.querySelector('meta[name="twitter:description"]').content=desc;
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function clearNoindex() {
        const robotsMeta = document.querySelector('meta[name="robots"]');
        if (LIVE && robotsMeta && robotsMeta.content.includes('noindex')) robotsMeta.remove();
    }

    function renderProductDetailView(productId, size = null) {
        stopSlide();
        clearNoindex();
        document.getElementById("notFoundView").style.display = "none";
        currentProductId = productId;
        const prod = productsDB[productId];
        if (prod.category === 'du-an') { currentSize = null; }
        else { if (size && Object.prototype.hasOwnProperty.call(prod.prices||{},size)) currentSize = size; else currentSize = Object.keys(prod.prices)[0]; }
        currentQuantity = 1;
        currentImageIndex = 0;
        v54PriceListOpen=false;
        renderProductDetail();
        document.getElementById("homeView").style.display = "none";
        document.getElementById("detailView").style.display = "block";
        document.getElementById("cartView").style.display = "none";
        document.getElementById("aboutView").style.display = "none";
        document.getElementById("blogView").style.display = "none";
        document.getElementById("blogDetailView").style.display = "none";
        document.getElementById("faqView").style.display = "none";
        window.scrollTo({ top: 0, behavior: "smooth" });
        trackViewContent(productId);
        const prodMeta = productsDB[productId];
        const plainDesc = (prodMeta.desc || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0,160).replace(/([.!?])[^.!?]*$/, '$1');
        updateMeta(`${prodMeta.name} - Nệm Lê Gia`, plainDesc, `/${prodMeta.category}/${prodMeta.slug}`);
        updateSocialImage(prodMeta.img);
        document.querySelector('meta[property="og:type"]').content="product";
        setBreadcrumb([['Trang chủ','/'],[categoryLabel(prodMeta.category),'/danh-muc/'+prodMeta.category],[prodMeta.name,'/'+prodMeta.category+'/'+prodMeta.slug]]);
    }
    function renderCartView(openCheckout = false) {
        let robots=document.querySelector('meta[name="robots"]');
        if(!robots){robots=document.createElement('meta');robots.name='robots';document.head.appendChild(robots);}
        robots.content='noindex, nofollow';
        stopSlide();
        document.getElementById("notFoundView").style.display = "none";
        renderCartViewFunc();
        document.getElementById("homeView").style.display = "none";
        document.getElementById("detailView").style.display = "none";
        document.getElementById("cartView").style.display = "block";
        document.getElementById("aboutView").style.display = "none";
        document.getElementById("blogView").style.display = "none";
        document.getElementById("blogDetailView").style.display = "none";
        document.getElementById("faqView").style.display = "none";
        document.getElementById("checkoutFormContainer").style.display = (openCheckout && cart.length) ? 'block' : 'none';
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (openCheckout && cart.length > 0) {
            const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);trackInitiateCheckout(cart,total);
            clearTimeout(toastTimer);document.getElementById('toast').style.opacity='0';
            const heading=document.getElementById('checkoutHeading');heading.scrollIntoView({block:'start',behavior:'instant'});heading.focus({preventScroll:true});
        }
    }
    function prepareHome(search=null){
        currentSearch=typeof search==='string'&&search.trim()?search:null;
        currentFilter='all';resetAdvanced();
        searchInput.value=currentSearch||'';suggestionsBox.classList.remove('active');
        document.querySelectorAll('.filter-btn').forEach(b=>{const yes=currentSearch===null&&b.dataset.filter==='all';b.classList.toggle('active',yes);b.setAttribute('aria-selected',String(yes));});
        renderHomeView();renderFilteredProducts();
    }
    function navigateTo(url, title, state) {
        const fullUrl = basePath + url;
        history.pushState(state, title, siteHref(fullUrl));
        resetPageSchema();
        clearNoindex();
        
        const meta = ROUTE_META[fullUrl];
        updateMeta(meta ? meta.title : title, meta ? meta.desc : '', fullUrl);
        
        closeMobileMenu();

        if (state.type === 'home') {prepareHome(state.search);if(!currentSearch)window.scrollTo({top:0,behavior:'auto'});}
        else if (state.type === 'product') renderProductDetailView(state.productId, state.size);
        else if (state.type === 'cart') renderCartView(state.openCheckout || false);
        else if (state.type === 'about') renderAboutView();
        else if (state.type === 'blog') renderBlogView();
        else if (state.type === 'blog-detail') renderBlogDetailView(state.blogId);
        else if (state.type === 'faq') renderFaqView();
        else if (state.type === 'category') renderCategoryView(state.category);
        pageTracking();
    }
    
    function loadRouteFromPath() {
        closeMobileMenu();
        const path = getCleanPath();
        resetPageSchema();
        
        if (path === '/' || path === '') {
            clearNoindex();
            updateMeta(ROUTE_META['/'].title, ROUTE_META['/'].desc, '/');
            prepareHome(history.state?.search);
        }
        else if (path === '/gio-hang') {
            clearNoindex();
            updateMeta(ROUTE_META['/gio-hang'].title, ROUTE_META['/gio-hang'].desc, path);
            renderCartView();
        }
        else if (path === '/gioi-thieu') {
            clearNoindex();
            updateMeta(ROUTE_META['/gioi-thieu'].title, ROUTE_META['/gioi-thieu'].desc, path);
            renderAboutView();
        }
        else if (path === '/tin-tuc') {
            clearNoindex();
            updateMeta(ROUTE_META['/tin-tuc'].title, ROUTE_META['/tin-tuc'].desc, path);
            renderBlogView();
        }
        else if (path === '/hoi-dap') {
            clearNoindex();
            updateMeta(ROUTE_META['/hoi-dap'].title, ROUTE_META['/hoi-dap'].desc, path);
            renderFaqView();
        }
        else if(path.startsWith('/danh-muc/')){clearNoindex();renderCategoryView(path.slice('/danh-muc/'.length));}
        else if (path.startsWith('/tin-tuc/')) {
            const slug = path.replace('/tin-tuc/', '');
            const post = blogDB.find(p => p.slug === slug);
            if (post) { clearNoindex(); renderBlogDetailView(post.id); }
            else { renderNotFoundView(); }
        }
        else {
            const parts = path.split('/').filter(p => p);
            if (parts.length === 2) {
                const category = parts[0];
                const slug = parts[1];
                const productId = slugToId[slug];
                if (productId && Object.prototype.hasOwnProperty.call(productsDB,productId) && productsDB[productId].category === category) {
                    clearNoindex();
                    renderProductDetailView(productId,routeSize());
                } else {
                    renderNotFoundView();
                }
            } else {
                renderNotFoundView();
            }
        }
    }
    window.addEventListener('popstate', () => { loadRouteFromPath(); pageTracking(); });

    let toastTimer = null;
    function showToast(msg, isErr = false) {
        let t = document.getElementById('toast');
        t.textContent = msg;
        t.style.backgroundColor = isErr ? '#9f352d' : '#275846';
        t.style.opacity = '1';
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { t.style.opacity = '0'; }, 4500);
    }

    const CART_KEY=LIVE?'cart':'legia-v4-preview-cart';
    const MAX_QTY=99;
    let cart=[], cartUpdated=false, orderInFlight=false, miniCartReturnFocus=null, quickReturnFocus=null;
    function hasCartMutationLock(){if(!orderInFlight)return false;showToast('Đang gửi yêu cầu, vui lòng chờ kết quả.',true);return true;}
    function readSavedCart(){try{const raw=localStorage.getItem(CART_KEY);return raw===null?[]:hydrateCart(JSON.parse(raw));}catch(e){return null;}}
    function syncCartFromStorage(){
      if(orderInFlight)return;
      const saved=readSavedCart();if(saved===null)return;
      const before=JSON.stringify(cart);cart=saved;
      if(before!==JSON.stringify(cart)){updateCartCount();if(document.getElementById('miniCartDrawer').classList.contains('open'))renderMiniCart();if(document.getElementById('cartView').style.display==='block')renderCartViewFunc();}
    }
    window.addEventListener('storage',e=>{if(e.key===CART_KEY||e.key===null)syncCartFromStorage();});

    function hydrateCart(raw) {
      const result=[];
      if(!Array.isArray(raw)) return result;
      for(const item of raw.slice(0,1000)) {
        if(!item || typeof item.id!=='string'||!Object.prototype.hasOwnProperty.call(productsDB,item.id)) continue;
        const p=productsDB[item.id];
        if(typeof item.size!=='string'||!p.prices||!Object.prototype.hasOwnProperty.call(p.prices,item.size)) continue;
        if(!Number.isInteger(item.quantity)||item.quantity<1) continue;
        const price=p.prices[item.size];
        if(!Number.isFinite(price)||price<=0) continue;
        if((item.price!=null && item.price!==price)||(item.lastPrice!=null && item.lastPrice!==price)) cartUpdated=true;
        const old=result.find(x=>x.id===item.id&&x.size===item.size);
        if(old) old.quantity=Math.min(MAX_QTY,old.quantity+item.quantity);
        else result.push({id:item.id,size:item.size,quantity:Math.min(MAX_QTY,item.quantity),price,name:p.name,img:p.img});
      }
      return result;
    }
    try { cart=hydrateCart(JSON.parse(localStorage.getItem(CART_KEY))); } catch(e) {}
    function saveCart() {
      try {localStorage.setItem(CART_KEY,JSON.stringify(cart.map(({id,size,quantity,price})=>({id,size,quantity,lastPrice:price}))));}catch(e){}
      updateCartCount();
    }
    function updateCartCount() {
      const count=cart.reduce((s,i)=>s+i.quantity,0);
      document.getElementById('cartCount').innerText=count;
      document.getElementById('cartIcon').setAttribute('aria-label','Giỏ hàng, '+count+' sản phẩm');
      document.getElementById('stickyCartBtn').setAttribute('aria-label','Giỏ hàng, '+count+' sản phẩm');
      const badge=document.getElementById('stickyCartCount');badge.textContent=count>99?'99+':String(count);badge.hidden=count===0;
    }
    function addToCart(productId, size, quantity, openDrawer = true) {
        if(hasCartMutationLock())return;
        const prod = Object.prototype.hasOwnProperty.call(productsDB,productId) ? productsDB[productId] : null;
        if (!prod || !prod.prices || Object.keys(prod.prices).length === 0) {
            showToast("Sản phẩm này không thể đặt hàng trực tiếp. Vui lòng liên hệ để được tư vấn.", true);
            return;
        }
        const price = Object.prototype.hasOwnProperty.call(prod.prices,size)?prod.prices[size]:null;
        if (!Number.isFinite(price)||price<=0) { showToast("Kích thước này chưa có giá. Vui lòng chọn kích thước khác.", true); return; }
        const existing = cart.find(item => item.id === productId && item.size === size);
        if (!Number.isInteger(quantity)||quantity<1||(existing?.quantity||0)+quantity>MAX_QTY) {showToast("Số lượng tối đa mỗi kích thước là 99.",true);return;}
        if (existing) existing.quantity += quantity;
        else cart.push({ id: productId, size, quantity, price, name: prod.name, img: prod.img });
        saveCart();
        showToast(`Đã thêm ${quantity} ${prod.name} (${size}) vào giỏ!`);
        trackAddToCart(productId, size, quantity, price);
        if (openDrawer) openMiniCart();
    }
    function formatPrice(p) { return p.toLocaleString('vi-VN') + 'đ'; }
    
    function cartSummary(){
      const total=cart.reduce((sum,x)=>sum+x.price*x.quantity,0);
      const original=cart.reduce((sum,x)=>sum+Math.max(x.price,productsDB[x.id]?.oldPrices?.[x.size]||x.price)*x.quantity,0);
      return `<div class="v41-cart-summary"><div><span>Giá niêm yết</span><span>${formatPrice(original)}</span></div><div class="v41-saved"><span>Tiết kiệm</span><strong>${formatPrice(original-total)}</strong></div><div class="v41-final"><span>Tạm tính</span><span>${formatPrice(total)}</span></div><small>Chưa gồm phí giao hàng nếu có. Cửa hàng sẽ xác nhận trước khi giao.</small></div>`;
    }
    function cartFocusSnapshot(container){
      const el=document.activeElement;if(!container.contains(el)||!el.matches('button[data-cart-action]'))return null;
      return {key:el.dataset.cartKey,action:el.dataset.cartAction};
    }
    function restoreCartFocus(container,snapshot,fallback){
      if(!snapshot)return;
      const found=[...container.querySelectorAll('button[data-cart-action]')].find(b=>b.dataset.cartKey===snapshot.key&&b.dataset.cartAction===snapshot.action&&!b.disabled);
      (found||fallback)?.focus({preventScroll:true});
    }
    function cartKey(item){return item.id+'|'+item.size;}
    function renderCartViewFunc() {
        const container = document.getElementById('cartItemsList'), totalContainer = document.getElementById('cartTotal');
        const focused=cartFocusSnapshot(container);
        showNote61('orderForm',cart.reduce((n,i)=>n+i.price*i.quantity,0),cart);
        document.getElementById('proceedToCheckoutBtn').disabled=!cart.length;
        if (!cart.length) { document.getElementById('checkoutFormContainer').style.display='none'; container.innerHTML = '<div class="empty-cart"><i class="fas fa-shopping-cart" aria-hidden="true"></i>Giỏ hàng trống</div>'; totalContainer.innerHTML = ''; restoreCartFocus(container,focused,document.getElementById('backToHomeFromCart')); return; }
        let html = '', total = 0;
        cart.forEach((item, idx) => {
            let it = item.price * item.quantity; total += it;
            html += `<div class="cart-item"><div class="cart-item-info"><img src="${displayThumb(item.img)}" alt="${item.name}" width="60" height="60"><div class="cart-item-details"><strong>${displayProductName(productsDB[item.id])}</strong><br>${v60VariantCaption(item.size)}<br>${formatPrice(item.price)}<br><a class="v41-cart-link" href="${siteHref(productPath(item.id,item.size))}" data-v21-open="${item.id}" data-variant="${item.size}">Xem sản phẩm</a></div></div><div class="cart-item-actions"><button class="qty-down" data-cart-key="${cartKey(item)}" data-cart-action="down" data-index="${idx}" aria-label="Giảm số lượng">-</button><span>${item.quantity}</span><button class="qty-up" data-cart-key="${cartKey(item)}" data-cart-action="up" data-index="${idx}" aria-label="Tăng số lượng">+</button><button class="remove-item" data-cart-key="${cartKey(item)}" data-cart-action="remove" data-index="${idx}" aria-label="Xóa sản phẩm">Xóa</button></div><div class="cart-item-price">${formatPrice(it)}</div></div>`;
        });
        container.innerHTML = html;
        restoreCartFocus(container,focused,document.getElementById('backToHomeFromCart'));
        totalContainer.innerHTML = `${cartSummary()}${orderNote61(total,cart)}<button id="clearCartBtn" class="btn-clear-cart">Xóa tất cả</button>`;
    }

    function openMiniCart() {
        if(!document.getElementById('miniCartDrawer').classList.contains('open'))miniCartReturnFocus=document.activeElement;
        renderMiniCart();
        document.getElementById('miniCartDrawer').classList.add('open');
        document.getElementById('miniCartClose').focus({preventScroll:true});
        document.body.style.overflow = 'hidden';
    }
    function closeMiniCart() {
        if(!document.getElementById('miniCartDrawer').classList.contains('open'))return;
        document.getElementById('miniCartDrawer').classList.remove('open');
        document.body.style.overflow = '';
        if(miniCartReturnFocus?.isConnected)miniCartReturnFocus.focus({preventScroll:true});
        miniCartReturnFocus=null;
    }
    function renderMiniCart() {
        const body = document.getElementById('miniCartBody'), focused=cartFocusSnapshot(body);
        const totalEl = document.getElementById('miniCartTotal');
        const checkoutBtn = document.getElementById('miniCartCheckout');
        if (!cart.length) {
            body.innerHTML = '<div class="mini-cart-empty"><i class="fas fa-shopping-basket"></i>Giỏ hàng trống<br><small style="font-size:0.8rem; color:#8a9bb0">Hãy chọn sản phẩm yêu thích nhé!</small></div>';
            totalEl.innerHTML = '';
            checkoutBtn.disabled = true;
            checkoutBtn.style.opacity = '0.5';
            restoreCartFocus(body,focused,document.getElementById('miniCartClose'));
            return;
        }
        let total = 0;
        body.innerHTML = cart.map((item, idx) => {
            const sub = item.price * item.quantity;
            total += sub;
            return `<div class="mini-cart-item">
                <img src="${displayThumb(item.img)}" alt="${item.name}">
                <div class="mini-cart-item-info">
                    <div class="mini-cart-item-name">${displayProductName(productsDB[item.id])}</div>
                    <div class="mini-cart-item-size">${v60VariantCaption(item.size)}</div>
                    <div class="mini-cart-item-price">${formatPrice(sub)}</div>
                    <div class="mini-cart-item-qty">
                        <button data-cart-key="${cartKey(item)}" data-cart-action="down" onclick="changeMiniCartQty(${idx},-1)" aria-label="Giảm">−</button>
                        <span>${item.quantity}</span>
                        <button data-cart-key="${cartKey(item)}" data-cart-action="up" onclick="changeMiniCartQty(${idx},1)" aria-label="Tăng">+</button>
                        <button class="mini-cart-remove" data-cart-key="${cartKey(item)}" data-cart-action="remove" onclick="removeMiniCartItem(${idx})" aria-label="Xóa"><i class="fas fa-trash-alt"></i></button>
                    </div>
                </div>
            </div>`;
        }).join('');
        restoreCartFocus(body,focused,document.getElementById('miniCartClose'));
        totalEl.innerHTML = cartSummary()+orderNote61(cart.reduce((n,i)=>n+i.price*i.quantity,0),cart);
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
    }
    window.changeMiniCartQty = function(index, delta) {
        if(hasCartMutationLock()||!Number.isInteger(index)||![-1,1].includes(delta))return;
        if (!cart[index] || cart[index].quantity + delta < 1 || cart[index].quantity + delta > MAX_QTY) return;
        cart[index].quantity += delta;
        saveCart();
        renderMiniCart();
        if (document.getElementById('cartView').style.display === 'block') renderCartViewFunc();
    };
    window.removeMiniCartItem = function(index) {
        if(hasCartMutationLock()||!Number.isInteger(index)||!cart[index])return;
        cart.splice(index, 1);
        saveCart();
        renderMiniCart();
        if (document.getElementById('cartView').style.display === 'block') renderCartViewFunc();
    };
    document.getElementById('miniCartClose')?.addEventListener('click', closeMiniCart);
    document.getElementById('miniCartOverlay')?.addEventListener('click', closeMiniCart);
    document.getElementById('miniCartContinue')?.addEventListener('click', closeMiniCart);
    document.getElementById('miniCartCheckout')?.addEventListener('click', function() {
        closeMiniCart();
        navigateTo('/gio-hang', 'Giỏ hàng - Nệm Lê Gia', { type: 'cart', openCheckout: true });
    });

    document.getElementById('cartItemsList').addEventListener('click', function(e) {
        const target = e.target.closest('button');
        if (!target||hasCartMutationLock()) return;
        const idx = target.dataset.index;
        if (idx === undefined) return;
        const index = parseInt(idx);
        if(!cart[index]) return;
        
        if (target.classList.contains('qty-down')) {
            if (cart[index].quantity > 1) { cart[index].quantity--; }
            else if (confirm('Xóa sản phẩm này?')) { cart.splice(index, 1); }
            else { return; }
            saveCart(); renderCartViewFunc();
        } else if (target.classList.contains('qty-up')) {
            if(cart[index].quantity>=MAX_QTY)return; cart[index].quantity++; saveCart(); renderCartViewFunc();
        } else if (target.classList.contains('remove-item')) {
            if (confirm('Xóa sản phẩm này?')) { 
                cart.splice(index, 1); 
                saveCart(); 
                renderCartViewFunc(); 
            }
        }
    });

    document.getElementById('cartTotal').addEventListener('click', function(e) {
        if (e.target && e.target.id === 'clearCartBtn') {
            if(hasCartMutationLock())return;
            if (cart.length && confirm('Xóa toàn bộ giỏ?')) { 
                cart = []; 
                saveCart(); 
                renderCartViewFunc(); 
                showToast('Đã xóa giỏ hàng.'); 
            }
        }
    });

    document.getElementById('productGrid').addEventListener('click', function(e) {
        const card = e.target.closest('.product-card'); if (!card || e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
        e.preventDefault(); openVariant(card.dataset.id,card.dataset.size||null);
    });
    document.getElementById('flashGrid').addEventListener('click', function(e) {
        const card = e.target.closest('.flash-card'); if (!card || e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return; e.preventDefault();
        const id = card.dataset.id;
        if (id) { const prod = productsDB[id]; const newUrl = `/${prod.category}/${prod.slug}`; navigateTo(newUrl, `Nệm Lê Gia - ${prod.name}`, { type: 'product', productId: id }); }
    });
    document.getElementById('flashGrid').addEventListener('keydown', function(e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const card = e.target.closest('.flash-card'); if (!card) return;
        e.preventDefault();
        const id = card.dataset.id;
        if (id) { const prod = productsDB[id]; const newUrl = `/${prod.category}/${prod.slug}`; navigateTo(newUrl, `Nệm Lê Gia - ${prod.name}`, { type: 'product', productId: id }); }
    });

    document.getElementById('relatedContainer').addEventListener('click', function(e) {
        const card = e.target.closest('.related-card');
        if (!card || e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return; e.preventDefault();
        const id = card.dataset.id; const slug = card.dataset.slug; const category = card.dataset.category;
        if (id) { const newUrl = `/${category}/${slug}`; navigateTo(newUrl, `Nệm Lê Gia - ${productsDB[id].name}`, { type: 'product', productId: id }); }
    });
    document.getElementById('relatedContainer').addEventListener('keydown', function(e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const card = e.target.closest('.related-card'); if (!card) return;
        e.preventDefault();
        const id = card.dataset.id; const slug = card.dataset.slug; const category = card.dataset.category;
        if (id) { const newUrl = `/${category}/${slug}`; navigateTo(newUrl, `Nệm Lê Gia - ${productsDB[id].name}`, { type: 'product', productId: id }); }
    });

    function getAccessorySize(size) {
        if (!size) return null;
        const sizeMap = {
            "1m x 2m": "1m0 x 2m",
            "1m0 x 2m": "1m0 x 2m",
            "1m2 x 2m": "1m2 x 2m",
            "1m4 x 2m": "1m4 x 2m",
            "1m6 x 2m": "1m6 x 2m",
            "1m8 x 2m": "1m8 x 2m",
            "2m x 2m": "2m0 x 2m",
            "2m0 x 2m": "2m0 x 2m",
            "2m2 x 2m": "2m2 x 2m",
            "2m x 2m2": "2m x 2m2"
        };
        const base = size.replace(/x\s*\d+cm/gi, '').trim().replace(/\s+/g, ' ');
        if (sizeMap[base] && productsDB['bao-ve-nem'].prices[sizeMap[base]]) return sizeMap[base];
        return null;
    }

    function renderRelatedProducts(category, currentId) {
        if (category === 'khuyen-mai' || category === 'du-an' || category === 'phu-kien') { document.getElementById('relatedContainer').innerHTML = ''; return; }
        const related = Object.keys(productsDB).filter(id => productsDB[id].category === category && id !== currentId).slice(0, 4);
        if (related.length === 0) { document.getElementById('relatedContainer').innerHTML = ''; return; }
        let html = `<div class="related-title">📌 Sản phẩm liên quan</div><div class="related-grid">`;
        related.forEach(id => {
            const p = productsDB[id];
            const demoPrice = p.prices && Object.keys(p.prices).length ? p.prices[Object.keys(p.prices)[0]] : 0;
            html += `<a class="related-card" href="${siteHref('/'+p.category+'/'+p.slug)}" data-id="${id}" data-slug="${p.slug}" data-category="${p.category}"><img class="related-img" src="${displayThumb(p.img)}" alt="${p.name}" width="300" height="300" loading="lazy" decoding="async"><div class="related-info"><div class="related-name">${displayProductName(p)}</div><div class="related-price">${demoPrice ? formatPrice(demoPrice) : ''}</div></div></a>`;
        });
        html += `</div>`;
        document.getElementById('relatedContainer').innerHTML = html;
    }

    function renderTrustSection() {
        const html = `
            <h3><i class="fas fa-shield-alt"></i> Vì sao khách tin chọn Nệm Lê Gia?</h3>
            <div class="trust-detail-list">
                <div class="trust-detail-item"><i class="fas fa-certificate"></i> <span><strong>100% hàng chính hãng</strong>, có tem bảo hành</span></div>
                <div class="trust-detail-item"><i class="fas fa-undo-alt"></i> <span><strong>Đổi trả</strong> theo chính sách công bố</span></div>
                <div class="trust-detail-item"><i class="fas fa-truck"></i> <span><strong>Giao hàng tận giường</strong></span></div>
                <div class="trust-detail-item"><i class="fas fa-shield-alt"></i> <span><strong>Bảo hành chính hãng</strong> theo từng dòng nệm</span></div>
                <div class="trust-detail-item"><i class="fas fa-store"></i> <span><strong>Showroom</strong> tại 123 Bùi Trang Chước, Đà Nẵng</span></div>
            </div>
            <div class="v55-trust-actions"><button type="button" class="v21-outline" onclick="openPolicy('giao-hang')">Giao hàng &amp; đổi trả</button><button type="button" class="v21-outline" onclick="openPolicy('thanh-toan')">Thanh toán</button><button class="v21-outline" type="button" onclick="navigateTo('/gioi-thieu','Giới thiệu - Nệm Lê Gia',{type:'about'})">Thông tin showroom</button></div>
        `;
        const container = document.getElementById('trustContainer');
        if (container) container.innerHTML = html;
    }

    let v54PriceListOpen=false;
    function v54UpdateTotal(){const node=document.getElementById('v54Total');if(node)node.textContent=formatPrice(productsDB[currentProductId].prices[currentSize]*currentQuantity);}
    function v54SelectSize(size,focusId){
      const p=productsDB[currentProductId];if(!Object.prototype.hasOwnProperty.call(p.prices||{},size))return;
      v54PriceListOpen=focusId!=='v54PriceList'&&!!document.getElementById('v54PriceList')?.open;
      currentSize=size;history.replaceState({type:'product',productId:currentProductId,size:currentSize},'',siteHref(productPath(currentProductId,currentSize)));
      currentQuantity=1;renderProductDetail();renderTrustSection();renderRelatedProducts(p.category,currentProductId);
      if(focusId==='v60Thickness'){document.querySelector('#v60Thickness [aria-pressed="true"]')?.focus({preventScroll:true});}
      else{[...document.querySelectorAll('#detailSizeChips .chip')].find(b=>b.dataset.size===currentSize)?.focus({preventScroll:true});if(focusId==='v54PriceList')document.querySelector('#v54VariantStart')?.scrollIntoView({block:'start'});}
    }
    function v60VariantPicker(prod,sizeOptions){
      const current=parseVariant(currentSize),thicknesses=[...new Set(sizeOptions.map(sz=>parseVariant(sz)?.thickness).filter(t=>t!=null))].sort((a,b)=>a-b);
      const shown=thicknesses.length?sizeOptions.filter(sz=>parseVariant(sz)?.thickness===current?.thickness||!parseVariant(sz)):sizeOptions;
      shown.sort((a,b)=>{const x=parseVariant(a),y=parseVariant(b);return x&&y?(x.width-y.width||x.length-y.length):0;});
      const depths=thicknesses.length?`<div class="v60-depth"><span class="v60-label">Độ dày</span><div id="v60Thickness" role="group" aria-label="Độ dày">${thicknesses.map(t=>`<button type="button" data-thickness="${t}" aria-pressed="${t===current?.thickness}" class="v60-depth-btn">${t} cm</button>`).join('')}</div></div>`:'';
      return `<div id="v54VariantStart" class="v60-picker">${depths}<div class="v60-picker-heading"><span class="v60-label">Kích thước (rộng × dài)</span><span>${shown.length} lựa chọn</span></div><div class="size-chips v60-size-grid" id="detailSizeChips" role="group" aria-label="Kích thước và giá bán">${shown.map(sz=>`<button type="button" class="chip v60-size-card ${sz===currentSize?'selected':''}" data-size="${sz}" aria-pressed="${sz===currentSize}"><span class="v60-size-name">${v60Dimension(sz)}</span><strong>${formatPrice(prod.prices[sz])}</strong><span class="v60-choice-check" aria-hidden="true">✓</span></button>`).join('')}</div></div>`;
    }
    function v54SetPhoto(index){const p=productsDB[currentProductId],images=p.images||[p.img];currentImageIndex=(index+images.length)%images.length;const url=displayImage(images[currentImageIndex]);for(const img of [document.getElementById('mainImage'),document.getElementById('v54FullPhoto')]){if(!img)continue;img.removeAttribute('data-fallback');img.src=url;img.alt=p.name+' – ảnh '+(currentImageIndex+1);}
      document.querySelectorAll('.v54-thumb').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.index)===currentImageIndex)));document.getElementById('v54PhotoCount').textContent=(currentImageIndex+1)+' / '+images.length;document.getElementById('v54PhotoNav').hidden=images.length<2;document.getElementById('v54PrevPhoto').disabled=images.length<2;document.getElementById('v54NextPhoto').disabled=images.length<2;}
    document.getElementById('v54PrevPhoto').addEventListener('click',()=>v54SetPhoto(currentImageIndex-1));document.getElementById('v54NextPhoto').addEventListener('click',()=>v54SetPhoto(currentImageIndex+1));
    document.getElementById('v54CopyConsult').addEventListener('click',async()=>{const field=document.getElementById('v54ConsultText');try{if(!navigator.clipboard?.writeText)throw Error('unavailable');await navigator.clipboard.writeText(field.value);document.getElementById('v54CopyConsult').textContent='Đã sao chép';}catch(e){field.focus();field.select();document.getElementById('v54CopyConsult').textContent='Hãy sao chép phần đã chọn';}});
    // Display copy only. Keep SEO, comparison and advisor inputs unchanged.
    function officialProductInfo(product){
        const bySlug = {
  "everon": "Nệm bông ép Everon là sản phẩm mang thương hiệu Hàn Quốc, được sản xuất trên dây chuyền công nghệ tiên tiến, đảm bảo chất lượng vượt trội. Lõi bông ép có mật độ cao, tạo độ cứng vừa phải, hỗ trợ cột sống và giảm áp lực lên các khớp xương. Bề mặt thoáng khí, không bí bách, thích hợp cho mọi đối tượng, kể cả trẻ em và người cao tuổi. Sản phẩm có độ bền tốt, ít bị xẹp lún, dễ dàng vệ sinh và bảo quản. Giảm ngay 21%, sở hữu ngay nệm chất lượng Hàn Quốc với giá ưu đãi.",
  "seoul": "Nệm bông ép Seoul được làm từ bông ép cao cấp, có độ đàn hồi và độ cứng vừa phải, mang lại cảm giác thoải mái và dễ chịu. Sản phẩm đặc biệt chống xẹp lún, giữ form dáng lâu dài, rất thích hợp cho người dùng có nhu cầu nằm lâu hoặc cần hỗ trợ cột sống. Với thiết kế gọn nhẹ, dễ dàng di chuyển và lắp đặt, Seoul là lựa chọn lý tưởng cho phòng ngủ, phòng trọ hay khách sạn. Giá thành hợp lý, lại được giảm đến 44%, bạn sẽ không phải đắn đo khi chọn mua.",
  "dong-phu": "Nệm cao su thiên nhiên Đồng Phú dòng Friendly được chiết xuất từ mủ cao su tự nhiên tinh khiết, mang lại sự êm ái, mềm mại nhưng vẫn đảm bảo độ nâng đỡ cần thiết. Bề mặt nệm thoáng khí, không gây bí nhiệt, giúp bạn duy trì giấc ngủ liên tục và sâu giấc. Đặc biệt, sản phẩm có độ bền cao, ít bị xẹp lún theo thời gian. Ưu đãi giảm 28% – quá hời để sở hữu.",
  "lien-a": "Nệm cao su thiên nhiên Liên Á Classic là lựa chọn hoàn hảo cho những ai yêu thích sự nguyên chất và an toàn. Với 100% mủ cao su tự nhiên, nệm có độ đàn hồi lý tưởng, hỗ trợ cột sống và các khớp xương, giảm áp lực khi nằm. Đặc tính không gây dị ứng, không mùi hóa chất, rất thân thiện với làn da nhạy cảm. Được giảm 16%, đây là cơ hội tốt để nâng cấp giấc ngủ của bạn.",
  "png": "Nệm cao su thiên nhiên PNG được sản xuất từ nguồn mủ cao su thiên nhiên chất lượng cao trong nước, đáp ứng tiêu chuẩn khắt khe về an toàn sức khỏe. Sản phẩm có độ đàn hồi tốt, khả năng nâng đỡ vượt trội, giúp giảm áp lực lên cột sống và các khớp xương. Bề mặt thoáng khí, không gây bí nhiệt, kháng khuẩn tự nhiên và không gây dị ứng. Đặc biệt, nệm có độ bền cao, ít bị xẹp lún theo thời gian, mang lại giấc ngủ thoải mái và bền bỉ. Giảm ngay 25%, cơ hội sở hữu sản phẩm chất lượng với giá ưu đãi.",
  "thang-loi": "Nệm cao su thiên nhiên Thắng Lợi thuộc dòng cao cấp với mật độ cao su dày đặc, mang lại độ cứng vừa phải và khả năng nâng đỡ tuyệt vời. Sản phẩm được thiết kế để phân tán trọng lực cơ thể, giúp giảm đau lưng và căng cơ sau một ngày làm việc. Chất liệu cao su tự nhiên giúp điều hòa nhiệt độ, mát mẻ vào mùa hè và ấm áp vào mùa đông. Bền bỉ theo thời gian, giảm giá sốc 40% – đừng bỏ lỡ!",
  "van-thanh": "Nệm cao su thiên nhiên Vạn Thành được sản xuất từ mủ cao su nguyên chất, giúp kháng khuẩn tự nhiên, ngăn ngừa nấm mốc và các tác nhân gây dị ứng. Với cấu trúc đàn hồi vượt trội, sản phẩm nâng đỡ cột sống tối ưu, mang lại giấc ngủ sâu và thoải mái. Thoáng khí tốt, không bí bách, phù hợp với mọi Khách Hàng, đặc biệt là người lớn tuổi và trẻ nhỏ. Giảm ngay 22%.",
  "comfort": "Nệm Foam Cao Cấp Comfort là sự kết hợp hoàn hảo giữa công nghệ vật liệu hiện đại và thiết kế tinh tế, mang đến cho bạn một không gian nghỉ dưỡng đích thực ngay tại nhà.<br><br><strong>Những ưu điểm vượt trội:</strong><br>- <strong>Lõi nệm vững chắc:</strong> Được cấu tạo từ mút ép (foam ép) tỉ trọng cao, mang lại khả năng nâng đỡ cơ thể tối ưu, phân tán áp lực hiệu quả và đặc biệt không lo bị xẹp lún theo thời gian.<br>- <strong>Thiết kế 2 lớp áo nệm độc đáo:</strong><br>&nbsp;&nbsp;&nbsp;&nbsp;+ <i>Lớp áo trong cùng:</i> Ôm sát lõi nệm, đóng vai trò như một tấm khiên vững chắc bảo vệ nệm khỏi bụi bẩn, tăng tuổi thọ sản phẩm.<br>&nbsp;&nbsp;&nbsp;&nbsp;+ <i>Lớp áo ngoài cùng:</i> Được may từ chất liệu vải gấm cao cấp, không chỉ mang lại vẻ ngoài xa hoa, quý phái mà còn cực kỳ thoáng khí. Bề mặt vải mềm mại, mát mẻ, giúp làn da luôn dễ chịu, không gây bí bách.<br>- <strong>Trải nghiệm tuyệt vời:</strong> Độ đàn hồi tốt cùng bề mặt vải gấm thoáng khí giúp bạn chìm vào giấc ngủ sâu, êm ái và tràn đầy năng lượng mỗi sáng thức giấc.",
  "csn-thang-loi": "Nệm cao su tổng hợp CSN Thắng Lợi được sản xuất từ hợp chất cao su chất lượng cao, mang lại độ đàn hồi tốt và khả năng chịu lực vượt trội. Với cấu trúc đặc khít, nệm có độ cứng vừa phải, hỗ trợ cột sống và phân tán áp lực hiệu quả. Sản phẩm có nhiều độ dày 10cm, 15cm, 20cm để bạn lựa chọn, phù hợp với nhiều nhu cầu sử dụng khác nhau. Bề mặt thoáng khí, không gây bí nhiệt, dễ vệ sinh. Đặc biệt, với mức giảm lên đến 55%, đây là giải pháp tiết kiệm và chất lượng cho mọi gia đình.",
  "diamond": "Nệm cao su tổng hợp Diamond được sản xuất từ công nghệ hiện đại, kết hợp giữa độ đàn hồi và độ cứng lý tưởng. Sản phẩm mang lại cảm giác êm ái nhưng vẫn có khả năng nâng đỡ tốt, giúp giảm đau mỏi và căng thẳng sau ngày dài. Với nhiều kích thước và độ dày đa dạng (10cm, 15cm, 20cm), Diamond phù hợp với mọi không gian phòng ngủ. Chất liệu cao su tổng hợp cao cấp giúp sản phẩm bền bỉ, chống ẩm mốc và ít bị biến dạng. Giảm giá 50% – cơ hội vàng để nâng cấp giấc ngủ của bạn.",
  "lotus": "Nệm CSTH được sản xuất với công nghệ tiên tiến, kết hợp độ đàn hồi và khả năng nâng đỡ vượt trội. Sản phẩm thoáng khí, không bí nhiệt, phù hợp với mọi Khách Hàng.<br><br><strong>Cấu tạo 5 lớp</strong> (nằm được 2 mặt):<br><ul style=\"margin:8px 0 12px 20px;list-style:disc;\"><li><strong>Lớp 1:</strong> Vải thoáng khí – mềm mại, thấm hút tốt</li><li><strong>Lớp 2:</strong> Lớp foam – tạo độ êm ái</li><li><strong>Lớp 3:</strong> Lõi mút ép – chắc chắn, nâng đỡ cột sống</li><li><strong>Lớp 4:</strong> Lớp foam – tăng cường thoải mái</li><li><strong>Lớp 5:</strong> Vải thoáng khí – bề mặt êm, dễ chịu</li></ul><br>✅ <strong>Bảo hành 10 năm</strong><br>✅ <strong>Nằm thử 30 ngày</strong><br>✅ <strong>Đổi trả miễn phí</strong> nếu không hài lòng<br><br>Giá bán đã bao gồm phí giao hàng tận nơi tại nội thành Đà Nẵng. Với mức giảm sốc 35%, đây là cơ hội không thể bỏ qua.",
  "premium": "Nệm lò xo túi cao cấp sử dụng công nghệ lò xo túi độc lập, từng lò xo được bọc túi vải riêng, giúp chống ồn và chống rung lắc tối đa. Nhờ đó, giấc ngủ của bạn và người thân không bị gián đoạn. Sản phẩm dày 24cm, nâng đỡ cột sống tối ưu, giảm áp lực lên các khớp xương.<br><br><strong>Cấu tạo 9 lớp</strong> (nằm được 2 mặt):<br><ul style=\"margin:8px 0 12px 20px;list-style:disc;\"><li><strong>Lớp 1:</strong> Vải gấm cao cấp – Mềm mại, sang trọng</li><li><strong>Lớp 2:</strong> Lớp foam – Êm ái, đàn hồi tốt</li><li><strong>Lớp 3:</strong> Lớp bông – Tạo cảm giác dễ chịu, thoáng khí</li><li><strong>Lớp 4:</strong> Vải không dệt – Cách ly, thoáng khí</li><li><strong>Lớp 5:</strong> Khung lò xo túi – Nâng đỡ độc lập, giảm rung lắc</li><li><strong>Lớp 6:</strong> Vải không dệt – Cách ly, bảo vệ lõi</li><li><strong>Lớp 7:</strong> Lớp bông – Gia tăng độ êm ái tối đa</li><li><strong>Lớp 8:</strong> Lớp foam – Đàn hồi, cân bằng cơ thể</li><li><strong>Lớp 9:</strong> Vải gấm cao cấp – Bền đẹp, an toàn cho da</li></ul><br>✅ <strong>Bảo hành 10 năm</strong> – cam kết chất lượng bền vững.<br>✅ <strong>Nằm thử 30 ngày</strong> – thoải mái trải nghiệm tại nhà.<br>✅ <strong>Đổi trả miễn phí</strong> nếu chưa ưng ý – hoàn toàn không lo lắng.<br><br>Giá bán đã bao gồm phí giao hàng tận nơi tại nội thành Đà Nẵng. Với mức giảm sốc 38%, đây là cơ hội tuyệt vời để sở hữu chiếc nệm lò xo túi cao cấp với giá cực kỳ ưu đãi.",
  "celina": "Nệm lò xo túi Celina với công nghệ lò xo túi độc lập hiện đại, từng lò xo được bọc trong túi vải riêng biệt, giúp giảm thiểu tiếng ồn và chống rung lắc tối đa. Nhờ đó, khi người nằm trở mình, giấc ngủ của người bên cạnh vẫn được bảo đảm không bị gián đoạn. Độ dày 24cm tạo cảm giác chắc chắn, êm ái, nâng đỡ cơ thể tốt, giảm áp lực lên cột sống. Lớp đệm mút cao cấp phía trên thoáng khí, mềm mại, giúp bạn có giấc ngủ sâu và ngon. Sản phẩm thích hợp cho những ai mong muốn sự sang trọng và tiện nghi trong không gian ngủ. Với mức giảm 35%, Celina là sự lựa chọn hoàn hảo cho giấc ngủ trọn vẹn.",
  "elan": "Nệm lò xo túi Elan với công nghệ lò xo túi hiện đại, được cuộn hộp tiện lợi, dễ vận chuyển và lắp đặt. Hệ thống lò xo độc lập mang lại sự êm ái, không gây tiếng ồn, phù hợp với cặp đôi hoặc người ngủ nhạy cảm. Bề mặt nệm được phủ lớp vải thoáng khí, mềm mại, tạo cảm giác dễ chịu khi nằm. Độ bền cao, bảo hành lâu dài, Elan xứng đáng là người bạn đồng hành tin cậy cho giấc ngủ. Giảm ngay 30%, hãy trải nghiệm sự khác biệt ngay hôm nay.",
  "karina": "Nệm lò xo túi Karina với thiết kế sang trọng, kết hợp hài hòa giữa phong cách Á và Âu, không chỉ mang đến cho bạn giấc ngủ tuyệt vời, nệm còn giúp trang trí tinh tế cho căn phòng ngủ của bạn.<br><br><strong>Những điểm nổi bật của nệm lò xo túi Karina</strong><br>- <strong>Lò xo túi độc lập:</strong> Dù thuộc phân khúc nệm lò xo túi phổ thông nhưng nệm Karina vẫn được Nệm Ưu Việt sử dụng khung lò xo kết cấu dạng túi IPS 2.0 độc lập, loại khung lò xo nệm hiện đại nhất hiện nay với nhiều ưu điểm vượt trội.<br>- <strong>Chất liệu bề mặt đàn hồi cao:</strong> Lớp lót trên bề mặt nệm lò xo túi Karina sử dụng chất liệu Foam Ép hợp tỷ trọng cao lên đến 85kg/m3, giúp tấm nệm có độ đàn hồi cao, mang lại cảm giác mềm mại, êm ái và thoải mái cho người nằm, chất liệu còn có độ cứng cáp và bền bỉ tốt.<br>- <strong>Ngoại quan thẩm mỹ:</strong> Nệm sở hữu chiều cao đến 22cm, cùng thiết kế 2 viền áo nệm được may bằng vải Valize hoa văn đẹp mắt cùng đường may tinh tế, những thiết kế tỉ mỉ này đã mang đến một ngoại quan thẩm mỹ và sang trọng cho nệm lò xo túi Karina của Nệm Ưu Việt, một trong những yếu tố người tiêu dùng rất quan tâm khi lựa chọn mua nệm lò xo túi.<br>- <strong>Áo nệm mềm mại:</strong> Không chỉ giúp mang đến tính thẩm mỹ cho tấm nệm, áo nệm vải Valize khi may còn được chần foam tỉ trọng cao giúp gia tăng độ êm ái cho nệm Karina.<br>- <strong>Bảo hành 10 năm.</strong>",
  "platinum": "Nệm lò xo túi Platinum nổi bật với công nghệ lò xo túi độc lập, từng lò xo được bọc trong túi vải riêng, giúp giảm thiểu tiếng ồn và chống rung lắc khi người nằm trở mình. Nhờ đó, giấc ngủ của bạn sẽ không bị gián đoạn. Lớp đệm mút bên trên tạo cảm giác êm ái, thoáng khí, nâng đỡ cơ thể tốt. Sản phẩm được bảo hành lên đến 10 năm, thể hiện sự tin tưởng về chất lượng. Giảm giá 18%, đây là giải pháp lý tưởng cho những ai muốn trải nghiệm giấc ngủ công nghệ cao.",
  "bao-ve-nem": "Bảo vệ nệm là lớp phủ bảo vệ bề mặt nệm khỏi bụi bẩn, mồ hôi, vết bẩn. Sản phẩm mềm mại, thoáng khí, thấm hút tốt, dễ dàng tháo giặt và vệ sinh. Giúp kéo dài tuổi thọ nệm, giữ cho nệm luôn sạch sẽ và bền đẹp như mới. Phù hợp với mọi loại nệm, thiết kế ôm sát 4 góc, không bị xô lệch. Các sản phẩm đều đạt tiêu chuẩn khách sạn.",
  "bao-ve-nem-chong-tham": "Bảo vệ nệm chống thấm cấu tạo 3 lớp cao cấp với lớp màng chống thấm tiên tiến, bảo vệ nệm khỏi nước, chất lỏng và vết bẩn cứng đầu. Bề mặt vải cotton mềm mại, thoáng khí, không gây bí nhiệt. Lớp chống thấm giúp ngăn ngừa ẩm mốc và vi khuẩn phát triển, bảo vệ sức khỏe gia đình bạn. Dễ dàng tháo giặt và tái sử dụng nhiều lần. Các sản phẩm đều đạt tiêu chuẩn khách sạn.",
  "topper": "Topper nệm cao cấp là lớp đệm bổ sung êm ái, nâng cao trải nghiệm giấc ngủ của bạn. Bên trong là gòn microfiber, mang lại cảm giác êm mềm, hỗ trợ giảm đau lưng và cải thiện tư thế ngủ. Độ dày tiêu chuẩn giúp cải thiện độ êm cho nệm cũ hoặc nệm quá cứng. Dễ dàng lắp đặt và vệ sinh, lý tưởng cho phòng ngủ khách sạn, căn hộ và gia đình. Các sản phẩm đều đạt tiêu chuẩn khách sạn."
};
        return bySlug[product.slug] ?? product.desc;
    }
    function renderProductDetail() {
        const prod = productsDB[currentProductId];
        rememberRecent(currentProductId,currentSize);
        const isProject = prod.category === 'du-an';
        const hasPrice = prod.prices && Object.keys(prod.prices).length > 0;
        const imageList = prod.images || [prod.img];
        const mainImg = imageList[currentImageIndex] || imageList[0];
        let imagesHtml = `<div class="detail-image-gallery"><button type="button" class="v54-image-button" id="v54OpenPhoto" aria-label="Xem ảnh lớn ${prod.name}"><img class="detail-img" id="mainImage" decoding="async" src="${displayImage(mainImg)}" alt="${prod.name}" width="500" height="500" fetchpriority="high"><span class="v54-photo-caption">Xem ảnh lớn</span></button>${imageList.length>1?`<div class="thumbnail-list" style="display:flex;gap:8px;flex-wrap:wrap">${imageList.map((url,idx)=>`<button type="button" class="v54-thumb" data-index="${idx}" aria-label="Xem ảnh ${idx+1}" aria-pressed="${idx===currentImageIndex}"><img src="${displayThumb(url)}" alt="" width="64" height="64" loading="lazy" decoding="async"></button>`).join('')}</div>`:''}</div>`;
        let detailHtml = `<div class="product-grid-detail v57-product-layout"><div class="v57-product-heading"><div class="v21-breadcrumb"><button type="button" class="v21-text" id="detailBrowse">Danh mục</button> / ${categoryLabel(prod.category)}</div><h1 class="product-title">${displayProductName(prod)}</h1>`;
        if(hasPrice) detailHtml+=`<p class="v21-detail-meta">${Object.keys(prod.prices).length} ${new Set(Object.keys(prod.prices).map(v60Dimension)).size===Object.keys(prod.prices).length?'kích thước':'lựa chọn theo cỡ và độ dày'}</p>`;
        detailHtml+=`</div><div class="v57-product-media">${imagesHtml}</div><div class="v57-product-buy">`;
        if (isProject) { detailHtml += `<div style="margin:16px 0;">${prod.desc}</div>`; }
        else {
            
            if (hasPrice) {
                const price = prod.prices[currentSize]; const oldPrice = prod.oldPrices[currentSize]; const savePercent = prod.discountPercent; const sizeOptions = Object.keys(prod.prices);
                detailHtml += `<div class="price-wrapper v60-price-summary"><span class="v60-price-label">Giá bán cho kích thước đã chọn</span><div class="v60-price-line"><span class="discount-price">${formatPrice(price)}</span><span class="old-price">${formatPrice(oldPrice)}</span></div><span class="saving-badge">Tiết kiệm ${savePercent}% · ${formatPrice(oldPrice-price)}</span></div>`;
                detailHtml += v60VariantPicker(prod,sizeOptions);
                const hasDepth=sizeOptions.some(sz=>parseVariant(sz)?.thickness!=null);
                detailHtml += `<details class="v54-price-list v60-table" id="v54PriceList" ${v54PriceListOpen?'open':''}><summary>Xem bảng giá đầy đủ <span>(${sizeOptions.length})</span></summary><table><thead><tr><th scope="col">Kích thước (cm)</th>${hasDepth?'<th scope="col">Dày</th>':''}<th scope="col">Giá bán</th></tr></thead><tbody>${sizeOptions.map(sz=>{const v=parseVariant(sz);return `<tr class="${sz===currentSize?'is-selected':''}"><th scope="row"><button type="button" data-v54-size="${sz}" aria-pressed="${sz===currentSize}">${v?v.width+' × '+v.length:sz}</button></th>${hasDepth?`<td>${v?.thickness?v.thickness+' cm':'—'}</td>`:''}<td>${formatPrice(prod.prices[sz])}</td></tr>`}).join('')}</tbody></table></details>`;
                detailHtml += `<div class="quantity-selector"><button id="qtyMinus" aria-label="Giảm số lượng">-</button><span id="qtyValue" aria-live="polite">${currentQuantity}</span><button id="qtyPlus" aria-label="Tăng số lượng">+</button></div>`;
                detailHtml += `<div class="v54-total"><span>Tạm tính theo số lượng</span><strong id="v54Total" aria-live="polite">${formatPrice(price*currentQuantity)}</strong></div>`;
                detailHtml += `<button class="btn-add-to-cart" id="addToCartBtn"><i class="fas fa-cart-plus" aria-hidden="true"></i> Thêm vào giỏ</button><button class="btn-buy-now" id="quickBuyBtn">Mua nhanh</button>`;
                detailHtml += `<div class="v54-consult"><p>Chưa chắc về độ êm, bảo hành hoặc phí giao hàng? Hãy hỏi cửa hàng theo đúng mẫu và kích thước đã chọn.</p><div class="v54-consult-actions"><a class="v21-outline" href="tel:0905513984">Gọi tư vấn</a><button type="button" id="v54Consult" class="v21-primary">Tư vấn qua Zalo</button></div></div>`;
                detailHtml += `<div class="v52-actions"><button type="button" class="v21-outline" id="v52Save" aria-pressed="${isSaved(currentProductId,currentSize)}">${isSaved(currentProductId,currentSize)?'✓ Đã lưu':'♡ Lưu sản phẩm'}</button>${FILE_PREVIEW?'':'<button type="button" class="v21-outline" id="v52Share">Sao chép liên kết</button>'}</div>`;
                detailHtml += `<button type="button" class="v21-outline v21-detail-compare" data-compare-id="${currentProductId}" aria-pressed="${compareIds.includes(currentProductId)}">${compareIds.includes(currentProductId)?'✓ Đã chọn so sánh':'+ Thêm vào so sánh'}</button>`;
                
                detailHtml += `
                    <div class="return-policy-banner">
                        <i class="fas fa-shield-alt"></i>
                        <div>
                            <strong>Đổi trả theo chính sách công bố</strong>
                            <span>Giao hàng tận nơi.</span>
                        </div>
                    </div>
                `;

                if (prod.category !== 'phu-kien' && prod.category !== 'du-an') {
                    const accSize = getAccessorySize(currentSize);
                    const protectorPrice = productsDB['bao-ve-nem'].prices[accSize] || 0;
                    const topperPrice = productsDB['topper'].prices[accSize] || 0;
                    
                    if(protectorPrice > 0 && topperPrice > 0) {
                        detailHtml += `
                        <div class="combo-section">
                            <div class="combo-title"><i class="fas fa-gift" style="color:#d63384"></i> Phụ kiện phù hợp kích thước:</div>
                            <div class="combo-item">
                                <div class="combo-info">
                                    <img src="${displayThumb(productsDB['bao-ve-nem'].img)}" alt="Bảo vệ nệm chống bẩn" width="40" height="40" loading="lazy">
                                    <div>
                                        <div class="combo-name">Bảo vệ nệm (chống bẩn)</div>
                                        <div class="combo-price">${formatPrice(protectorPrice)}</div>
                                    </div>
                                </div>
                                <button class="btn-add-combo" onclick="addToCart('bao-ve-nem', '${accSize}', 1, false)">Thêm</button>
                            </div>
                            <div class="combo-item">
                                <div class="combo-info">
                                    <img src="${displayThumb(productsDB['topper'].img)}" alt="Topper nệm cao cấp" width="40" height="40" loading="lazy">
                                    <div>
                                        <div class="combo-name">Topper nệm cao cấp</div>
                                        <div class="combo-price">${formatPrice(topperPrice)}</div>
                                    </div>
                                </div>
                                <button class="btn-add-combo" onclick="addToCart('topper', '${accSize}', 1, false)">Thêm</button>
                            </div>
                        </div>`;
                    }
                }
            } else {
                detailHtml += `<p style="color:#c73e1d; font-weight:600; margin-top:20px;">Liên hệ Nệm Lê Gia để nhận báo giá theo số lượng.</p><button class="btn-hero" onclick="window.location.href='tel:0905513984'" style="margin-top:16px;">Gọi tư vấn</button>`;
            }
        }
        detailHtml += `</div></div>`;
        if(!isProject) detailHtml += `<section class="v2-description"><h2>Thông tin sản phẩm</h2>${officialProductInfo(prod)}</section>`;
        document.getElementById("productDetailSection").innerHTML = detailHtml;
        document.getElementById('v54OpenPhoto')?.addEventListener('click',()=>{document.getElementById('v54PhotoTitle').textContent=prod.name;v54SetPhoto(currentImageIndex);document.getElementById('v54PhotoDialog').showModal();});
        document.querySelectorAll('.v54-thumb').forEach(b=>b.addEventListener('click',()=>v54SetPhoto(Number(b.dataset.index))));
        document.getElementById('v54Consult')?.addEventListener('click',()=>{const text='Xin chào Nệm Lê Gia, tôi muốn tư vấn về '+prod.name+'\nKích thước: '+currentSize+'\nSố lượng: '+currentQuantity+'\nGiá tham khảo: '+formatPrice(prod.prices[currentSize])+'/sản phẩm\nNhờ cửa hàng xác nhận độ êm, bảo hành, phí giao và thời gian giao hàng.';document.getElementById('v54ConsultText').value=text;document.getElementById('v54CopyConsult').textContent='Sao chép nội dung';document.getElementById('v54ConsultDialog').showModal();});
        document.getElementById('v60Thickness')?.addEventListener('click',e=>{
          const button=e.target.closest('[data-thickness]');if(!button)return;
          const thickness=Number(button.dataset.thickness),v=parseVariant(currentSize);
          const candidates=Object.keys(prod.prices).filter(sz=>parseVariant(sz)?.thickness===thickness);
          const chosen=candidates.find(sz=>parseVariant(sz)?.bed===v?.bed)||candidates[0];
          if(chosen&&chosen!==currentSize)v54SelectSize(chosen,'v60Thickness');
        });
        document.getElementById('v54PriceList')?.addEventListener('click',e=>{const b=e.target.closest('[data-v54-size]');if(b)v54SelectSize(b.dataset.v54Size,'v54PriceList');});

        document.getElementById('v52Save')?.addEventListener('click',toggleSavedVariant);
        document.getElementById('v52Share')?.addEventListener('click',shareVariant);
        document.getElementById('detailBrowse')?.addEventListener('click',()=>{navigateTo('/','Trang chủ - Nệm Lê Gia',{type:'home'});document.getElementById('productListTitle').scrollIntoView({block:'start'});});
        document.querySelectorAll('.thumb-img').forEach(thumb => {
            thumb.addEventListener('click', function() {
                document.getElementById('mainImage').removeAttribute('data-fallback'); document.getElementById('mainImage').src = this.src;
                currentImageIndex = parseInt(this.dataset.index);
                document.querySelectorAll('.thumb-img').forEach(t => t.style.borderColor = 'transparent');
                this.style.borderColor = '#d63384';
            });
        });
        if (!isProject && hasPrice) {
            document.getElementById("detailSizeChips")?.addEventListener('click', function(e) {
                const chip = e.target.closest('.chip'); if (!chip) return;
                v54SelectSize(chip.dataset.size,'detailSizeChips');
            });
            document.getElementById("qtyMinus")?.addEventListener('click', function() { if (currentQuantity > 1) { currentQuantity--; document.getElementById("qtyValue").innerText = currentQuantity;v54UpdateTotal(); } });
            document.getElementById("qtyPlus")?.addEventListener('click', function() { if(currentQuantity>=MAX_QTY)return; currentQuantity++; document.getElementById("qtyValue").innerText = currentQuantity;v54UpdateTotal(); });
            document.getElementById("addToCartBtn")?.addEventListener('click', function() { addToCart(currentProductId, currentSize, currentQuantity); });
            document.getElementById("quickBuyBtn")?.addEventListener('click', function() { openQuickBuyModal(); });
        }
        
        if (!isProject && hasPrice) {
            const schemaId = 'dynamic-product-schema';
            const oldSchema = document.getElementById(schemaId);
            if (oldSchema) oldSchema.remove();
            const plainDesc = prod.desc.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g,' ').trim();
            const priceValue = prod.prices[currentSize];
            const mainUrl = SEO_BASE + canonicalPath(productPath(currentProductId));
            const brand = SEO_BRANDS[prod.slug];
            const schemaData = {
                "@context": "https://schema.org/",
                "@type": "Product",
                "@id": mainUrl + "#product",
                "url": mainUrl,
                "name": SEO_NAMES[prod.slug] || prod.name,
                ...(brand ? {brand: {"@type":"Brand", name:brand}} : {}),
                "image": imageList.map(seoImage),
                "description": plainDesc,
                "offers": {
                    "@type": "Offer",
                    "url": currentSize === Object.keys(prod.prices)[0] ? mainUrl : mainUrl+"?size="+encodeURIComponent(currentSize),
                    "seller": {"@id": SEO_BASE+"/#store"},
                    "priceCurrency": "VND",
                    "price": priceValue,
                    "itemCondition": "https://schema.org/NewCondition"
                }
            };
            const script = document.createElement('script');
            script.type = 'application/ld+json';
            script.id = schemaId;
            script.textContent = JSON.stringify(schemaData);
            document.head.appendChild(script);
        }

        bindLightboxEvents();
        renderTrustSection();
        renderRelatedProducts(prod.category, currentProductId);
    }

    let lightboxImages = [];
    let currentLightboxIndex = 0;
    function openLightbox(index) {
        const modal = document.getElementById('lightboxModal'); const img = document.getElementById('lightboxImage'); const caption = document.getElementById('lightboxCaption');
        if (!modal || !img) return; if (!lightboxImages.length) return;
        if (index < 0) index = lightboxImages.length - 1; if (index >= lightboxImages.length) index = 0;
        currentLightboxIndex = index; img.src = displayImage(lightboxImages[index]);
        caption.textContent = `Ảnh ${index+1} / ${lightboxImages.length}`;
        modal.classList.add('active'); document.body.style.overflow = 'hidden';
    }
    function closeLightbox() { const modal = document.getElementById('lightboxModal'); if (modal) modal.classList.remove('active'); document.body.style.overflow = ''; }
    function changeLightbox(direction) { openLightbox(currentLightboxIndex + direction); }
    function bindLightboxEvents() {
        const mainImage = document.getElementById('mainImage');
        if (mainImage && !mainImage.closest('#v54OpenPhoto')) { 
            mainImage.addEventListener('click', function() { 
                const prod = productsDB[currentProductId]; 
                if (prod) { 
                    lightboxImages = prod.images || [prod.img]; 
                    openLightbox(currentImageIndex);
                } 
            }); 
        }
    }
    document.addEventListener('DOMContentLoaded', function() {
        const modal = document.getElementById('lightboxModal'); const closeBtn = document.getElementById('lightboxClose'); const prevBtn = document.getElementById('lightboxPrev'); const nextBtn = document.getElementById('lightboxNext');
        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (prevBtn) prevBtn.addEventListener('click', function() { changeLightbox(-1); });
        if (nextBtn) nextBtn.addEventListener('click', function() { changeLightbox(1); });
        if (modal) {
            modal.addEventListener('click', function(e) { if (e.target === modal) closeLightbox(); });
            document.addEventListener('keydown', function(e) {
                if (!modal.classList.contains('active')) return;
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') changeLightbox(-1);
                if (e.key === 'ArrowRight') changeLightbox(1);
            });
        }
    });

        // V6.1. Keep the current picture visible until the new file is ready.
    const homeGallery = (() => {
      const root=document.querySelector('.hero-slideshow-container');
      const gallery=root.querySelector('.lg-gallery');
      const frames=[...gallery.querySelectorAll('.slideshow-slide')];
      const dots=root.querySelector('#slideDots');
      const toggle=root.querySelector('#slideToggle');
      const message=root.querySelector('.lg-announcement');
      const desktop=matchMedia('(min-width:769px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
      const duration=6000, count=frames.length, wrap=i=>(i+count)%count;
      root.style.setProperty('--lg-duration',duration+'ms');
      let current=0, requested=0, sequence=0, cleanupTimer, timer=null, warmTimer;
      let runningSince=0, remaining=duration, visible=false, enabled=false, paused=false;
      let hovering=false, focused=false, explicitPlay=false, busy=false;
      const steps=frames.map((frame,i)=>{
        const b=document.createElement('button');
        b.type='button';b.setAttribute('aria-label','Xem ảnh '+(i+1)+' — '+frame.querySelector('img').alt);
        b.addEventListener('click',()=>manual(i));dots.appendChild(b);return b;
      });
      const picture=i=>frames[wrap(i)].querySelector('img');
      function load(i){
        const img=picture(i);
        if(!img.hasAttribute('src')){
          img.srcset=img.dataset.srcset;
          img.src=img.dataset.src;
        }
        return img;
      }
      function updateInfo(){
        steps.forEach((s,i)=>s.setAttribute('aria-current',String(i===current)));
        frames.forEach((s,i)=>s.setAttribute('aria-hidden',String(i!==current)));
      }
      function warmNext(){
        clearTimeout(warmTimer);
        if(!enabled||!visible||document.hidden||navigator.connection?.saveData)return;
        warmTimer=setTimeout(()=>{if(enabled&&visible&&!document.hidden)load(current+1);},1000);
      }
      function freeze(){
        if(timer!==null){
          clearTimeout(timer); timer=null;
          remaining=Math.max(0,remaining-(performance.now()-runningSince));
        }
        root.classList.remove('lg-playing');
      }
      function reset(){
        freeze();remaining=duration;root.classList.remove('lg-timing');
      }
      function sync(){
        toggle.hidden=!desktop.matches;
        toggle.dataset.paused=String(paused);
        toggle.setAttribute('aria-label',paused?'Phát trình chiếu':'Tạm dừng trình chiếu');
        root.classList.toggle('lg-auto',desktop.matches);
        const mayRun=enabled&&visible&&desktop.matches&&!document.hidden&&!paused&&!busy&&
          (explicitPlay||(!hovering&&!focused));
        if(!mayRun){freeze();return;}
        if(timer!==null)return;
        root.classList.add('lg-timing','lg-playing');
        runningSince=performance.now();
        timer=setTimeout(()=>{timer=null;change(current+1,1,false);},remaining);
      }
      function clearAnimation(){
        clearTimeout(cleanupTimer);
        frames.forEach(f=>f.classList.remove('outgoing','entering','leaving'));
      }
      async function change(n,direction,byHand){
        const id=++sequence;
        busy=true;requested=wrap(n);reset();
        let next=requested;
        for(let attempts=0;attempts<count;attempts++){
          const img=load(next);
          if(!img.complete||!img.naturalWidth){
            try{await img.decode();}catch{}
          }
          if(id!==sequence)return;
          if(img.naturalWidth)break;
          if(attempts===count-1){
            busy=false;paused=true;requested=current;sync();
            message.textContent='Không tải được ảnh. Vui lòng thử lại.';return;
          }
          next=wrap(next+direction);
        }
        if(!byHand&&(!enabled||!visible||paused||document.hidden||!desktop.matches||(!explicitPlay&&(hovering||focused)))){
          busy=false;requested=current;sync();return;
        }
        if(next!==current){
          clearAnimation();
          root.style.setProperty('--lg-shift',direction>0?'100%':'-100%');
          const old=frames[current];old.classList.remove('active');old.classList.add('outgoing','leaving');
          current=next;frames[current].classList.add('active','entering');
          cleanupTimer=setTimeout(clearAnimation,850);
        }
        requested=current;busy=false;updateInfo();
        if(byHand)message.textContent='Ảnh '+(current+1)+' trên '+count+'. '+picture(current).alt;
        sync();warmNext();
      }
      function manual(n,dir=n<requested?-1:1){
        paused=desktop.matches;explicitPlay=false;
        change(n,dir,true);sync();
      }
      root.querySelector('#slidePrev').addEventListener('click',()=>manual(requested-1,-1));
      root.querySelector('#slideNext').addEventListener('click',()=>manual(requested+1,1));
      toggle.addEventListener('click',()=>{
        paused=!paused;explicitPlay=!paused;sync();
      });
      root.addEventListener('keydown',e=>{
        if(e.altKey||e.metaKey||e.ctrlKey)return;
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
          e.preventDefault();const dir=e.key==='ArrowLeft'?-1:1;manual(requested+dir,dir);
        }
      });
      root.addEventListener('mouseenter',()=>{hovering=true;explicitPlay=false;sync();});
      root.addEventListener('mouseleave',()=>{hovering=false;sync();});
      root.addEventListener('focusin',()=>{focused=true;explicitPlay=false;sync();});
      root.addEventListener('focusout',e=>{focused=root.contains(e.relatedTarget);sync();});
      let touch=null;
      gallery.addEventListener('touchstart',e=>{
        touch=e.touches.length===1?e.touches[0]:null;
      },{passive:true});
      gallery.addEventListener('touchcancel',()=>{touch=null;},{passive:true});
      gallery.addEventListener('touchend',e=>{
        if(!touch||e.touches.length)return;
        const dx=e.changedTouches[0].clientX-touch.clientX, dy=e.changedTouches[0].clientY-touch.clientY;
        touch=null;if(Math.abs(dx)<36||Math.abs(dx)<Math.abs(dy)*1.35)return;
        if(e.cancelable)e.preventDefault();
        const dir=dx<0?1:-1;manual(requested+dir,dir);
      },{passive:false});
      function mediaChanged(){explicitPlay=false;reset();sync();}
      if(desktop.addEventListener)desktop.addEventListener('change',mediaChanged);
      else desktop.addListener(mediaChanged);
      document.addEventListener('visibilitychange',()=>{sync();warmNext();});
      if('IntersectionObserver' in window){
        new IntersectionObserver(([entry])=>{
          visible=entry.isIntersecting&&entry.intersectionRatio>=.25;
          sync();warmNext();
        },{threshold:[0,.25]}).observe(root);
      }else visible=true;
      updateInfo();sync();root.classList.add('lg-ready');
      return {
        start(){enabled=true;const img=load(current);
          if(img.complete&&!img.naturalWidth)change(current+1,1,true);
          else img.onerror=()=>{if(enabled&&img===picture(current))change(current+1,1,true);};
          sync();warmNext();
        },
        stop(){enabled=false;sequence++;requested=current;busy=false;
          explicitPlay=false;hovering=false;focused=false;clearTimeout(warmTimer);reset();clearAnimation();}
      };
    })();


    let currentFilter = "all", currentSearch = null;
    const compareIds=[], compareVariants=new Map();
    const categoryLabels={'cao-su-thien-nhien':'Cao su thiên nhiên','cao-su-tong-hop':'Cao su tổng hợp / foam','bong-ep':'Bông ép','lo-xo-tui':'Lò xo túi','khuyen-mai':'Khuyến mãi','phu-kien':'Phụ kiện','du-an':'Dự án'};
    function categoryLabel(cat){return categoryLabels[cat]||cat;}
    function parseVariant(size) {
        const m=/^(\d+)m(\d*)\s*x\s*(\d+)m(\d*)(?:\s*x\s*(\d+)cm)?$/i.exec(size.trim());
        if(!m)return null;
        const width=Number(m[1])*100+Number((m[2]||'').padEnd(2,'0')),length=Number(m[3])*100+Number((m[4]||'').padEnd(2,'0'));
        return {bed:width+'x'+length,width,length,thickness:m[5]?Number(m[5]):null};
    }
    function v60Dimension(size){const v=parseVariant(size);return v?v.width+" × "+v.length+" cm":size;}
    function v60VariantCaption(size){const v=parseVariant(size);return v60Dimension(size)+(v?.thickness?" · Dày "+v.thickness+" cm":"");}
    function matchingVariants(p,{bed='',thickness='',min=0,max=Infinity,inclusiveMax=false}={}) {
        return Object.keys(p.prices||{}).filter(size=>{
            const v=parseVariant(size),price=p.prices[size];
            return Number.isFinite(price)&&price>=min&&(inclusiveMax?price<=max:price<max)&&(!bed||v?.bed===bed)&&(!thickness||v?.thickness===Number(thickness));
        }).sort((a,b)=>p.prices[a]-p.prices[b]);
    }
    function variantFilters() {
        const [lo,hi]=(document.getElementById('filterBudget').value||'').split(':');
        return {bed:document.getElementById('filterBed').value,thickness:document.getElementById('filterThickness').value,min:Number(lo)||0,max:hi?Number(hi):Infinity};
    }
    function openVariant(id,size) {
        const p=productsDB[id]; if(!p)return;
        const defaultSize=Object.keys(p.prices||{})[0];
        navigateTo(productPath(id,size===defaultSize ? null : size),'Nệm Lê Gia - '+p.name,{type:'product',productId:id,size});
    }
    function renderFilteredProducts() {
        filterBar61();
        const grid=document.getElementById('productGrid'), filters=variantFilters();
        const active=!!(filters.bed||filters.thickness||filters.min||Number.isFinite(filters.max));
        let ids=currentSearch!==null?searchProducts(currentSearch):Object.keys(productsDB).filter(id=>{
          const cat=productsDB[id].category;
          if(['khuyen-mai','du-an','phu-kien'].includes(currentFilter))return cat===currentFilter;
          if(currentFilter==='all')return !['du-an','phu-kien'].includes(cat);
          return cat===currentFilter;
        });
        const rows=ids.map(id=>({id,p:productsDB[id],sizes:matchingVariants(productsDB[id],filters)})).filter(r=>r.sizes.length||(!active&&!Object.keys(r.p.prices||{}).length));
        const price=r=>r.sizes.length?r.p.prices[r.sizes[0]]:Infinity;
        const sort=document.getElementById('sortProducts').value;
        if(sort==='asc')rows.sort((a,b)=>price(a)-price(b));
        if(sort==='desc')rows.sort((a,b)=>(Number.isFinite(price(b))?price(b):0)-(Number.isFinite(price(a))?price(a):0));
        if(sort==='discount')rows.sort((a,b)=>(b.p.discountPercent||0)-(a.p.discountPercent||0));
        document.getElementById('productListTitle').textContent=currentSearch!==null?'Kết quả: '+currentSearch:currentFilter==='all'?'Danh mục sản phẩm':categoryLabel(currentFilter);
        document.getElementById('resultCount').textContent=rows.length+' sản phẩm';
        document.getElementById('filterExplanation').textContent=active?'Giá hiển thị là giá thấp nhất trong các biến thể thỏa mãn đồng thời bộ lọc.':'';
        grid.innerHTML=rows.length?rows.map(({id,p,sizes})=>{
          const size=sizes[0],pay=size?p.prices[size]:0,old=p.oldPrices?.[size];
          return `<article class="v21-product-tile"><a class="product-card" href="${siteHref(productPath(id, active ? size : null))}" data-id="${id}" data-size="${size||''}">${p.discountPercent?`<div class="discount-badge">-${p.discountPercent}%</div>`:''}<img class="card-img" src="${displayThumb(p.img)}" alt="${p.name}" width="400" height="400" loading="lazy" decoding="async"><div class="card-info"><div class="card-title">${displayProductName(p,true)}</div><span class="v21-category">${categoryLabel(p.category)}</span><div class="card-price">${pay?(active?'':'Từ ')+formatPrice(pay):'Liên hệ báo giá'}</div>${old&&old>pay?`<div class="v2-old-price">${formatPrice(old)}</div>`:''}${size?`<div class="v21-size-caption">${v60VariantCaption(size).replace(' × ','×').split(' · ').map(part=>`<span>${part}</span>`).join(' ')}</div>`:''}<span class="v2-card-link">Chi tiết →</span></div></a>${size?`<button class="v21-compare-toggle" aria-label="So sánh ${displayProductName(p)}" type="button" data-compare-id="${id}" data-compare-size="${size}" aria-pressed="${compareIds.includes(id)}">${compareIds.includes(id)?'✓ Đã chọn':'+ So sánh'}</button>`:''}</article>`;
        }).join(''):'<div class="v21-empty">Không có sản phẩm phù hợp. Hãy thử thay đổi kích thước hoặc khoảng giá.</div>';
    }

    function renderFlashSale() {
        const allIds = Object.keys(productsDB).filter(id => productsDB[id].category !== 'khuyen-mai' && productsDB[id].category !== 'du-an' && productsDB[id].category !== 'phu-kien');
        const sorted = allIds.sort((a,b) => productsDB[b].discountPercent - productsDB[a].discountPercent);
        const flashIds = sorted.slice(0, 4);
        const grid = document.getElementById("flashGrid");
        grid.innerHTML = flashIds.map(id => {
            const p = productsDB[id];
            const demoPrice = p.prices && Object.keys(p.prices).length ? p.prices[Object.keys(p.prices)[0]] : 0;
            const oldPrice = p.oldPrices ? p.oldPrices[Object.keys(p.oldPrices)[0]] : 0;
            return `<a class="flash-card" href="${siteHref('/'+p.category+'/'+p.slug)}" data-id="${id}" data-slug="${p.slug}" data-category="${p.category}"><div class="flash-badge">-${p.discountPercent}%</div><img class="flash-img" src="${displayThumb(p.img)}" alt="${p.name}" width="300" height="300" loading="lazy" decoding="async"><div class="flash-info"><div class="flash-name">${displayProductName(p)}</div><div class="flash-price">${formatPrice(demoPrice)} <span class="flash-old-price">${formatPrice(oldPrice)}</span></div></div></a>`;
        }).join('');
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
            this.classList.add('active'); this.setAttribute('aria-selected', 'true');
            currentSearch=null; currentFilter = this.dataset.filter; if(document.body.classList.contains('v22-category-view')){if(currentFilter==='all')navigateTo('/','Trang chủ - Nệm Lê Gia',{type:'home'});else navigateTo('/danh-muc/'+currentFilter,categoryLabel(currentFilter),{type:'category',category:currentFilter});}else renderFilteredProducts();
        });
    });

    document.getElementById("sortProducts").addEventListener("change",renderFilteredProducts);
    const searchInput = document.getElementById("smartSearch");
    const suggestionsBox = document.getElementById("suggestionsBox");
    const categoryKeywords = {
        "cao-su-thien-nhien": ["cao su thiên nhiên", "nệm cao su thiên nhiên", "cao su tự nhiên", "nệm cao su tự nhiên", "cao su thiên", "thiên nhiên"],
        "cao-su-tong-hop": ["cao su tổng hợp", "nệm cao su tổng hợp", "cao su tổng", "tổng hợp", "comfort", "foam"],
        "bong-ep": ["bông ép", "nệm bông ép", "bong ep"],
        "lo-xo-tui": ["lò xo túi", "nệm lò xo túi", "lò xo", "nệm lò xo", "lò xo tui"],
        "khuyen-mai": ["khuyến mãi", "lotus", "premium"],
        "du-an": ["dự án", "nệm dự án", "chăn ga gối dự án", "khách sạn", "căn hộ"],
        "phu-kien": ["phụ kiện", "bảo vệ nệm", "chống thấm", "topper"]
    };
    function getCategoryFromKeyword(keyword) {
        const lower = normText(keyword.trim());
        for (let category in categoryKeywords) { for (let phrase of categoryKeywords[category]) { if (lower.includes(normText(phrase))) return category; } }
        return null;
    }
    function getSearchableText(prod) {
        let text = prod.name + ' ' + prod.category;
        if (prod.keywords) text += ' ' + prod.keywords.join(' ');
        return normText(text);
    }
    function searchProducts(keyword) {
        const q=normText(keyword.trim()); if(!q)return [];
        const tokens=q.split(/\s+/), category=getCategoryFromKeyword(q);
        return Object.entries(productsDB).map(([id,p])=>{
          const name=normText(p.name), hay=getSearchableText(p)+' '+normText(p.category.replace(/-/g,' ')+' '+id+' '+Object.keys(p.prices||{}).join(' '));
          const exact=name.includes(q)||normText(id)===q;
          const all=tokens.every(w=>hay.includes(w));
          const onlyCategory=category&&categoryKeywords[category].some(w=>normText(w)===q)&&p.category===category;
          return {id,score:exact?1000:all?100+tokens.filter(w=>name.includes(w)).length*10:onlyCategory?50:0};
        }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.id);
    }
    searchInput.addEventListener("input", function() {
        const keyword = this.value;
        if (keyword.length < 2) { suggestionsBox.classList.remove("active"); return; }
        const results = searchProducts(keyword);
        if (results.length === 0) { suggestionsBox.innerHTML = `<div class="suggestion-empty">Không tìm thấy sản phẩm phù hợp.</div>`; suggestionsBox.classList.add("active"); return; }
        const limited = results.slice(0, 6); let html = '';
        limited.forEach(id => {
            const prod = productsDB[id];
            const demoPrice = prod.prices && Object.keys(prod.prices).length ? prod.prices[Object.keys(prod.prices)[0]] : 0;
            html += `<button type="button" class="suggestion-item" data-id="${id}"><img src="${displayThumb(prod.img)}" alt="${prod.name}" width="40" height="40" loading="lazy" decoding="async"><div class="suggestion-info"><div class="suggestion-name">${prod.name}</div><div class="suggestion-meta">${prod.category.replace(/-/g, ' ')} ${demoPrice ? '• ' + formatPrice(demoPrice) : ''}</div></div></button>`;
        });
        suggestionsBox.innerHTML = html; suggestionsBox.classList.add("active");
    });
    suggestionsBox.addEventListener("click", function(e) {
        const item = e.target.closest(".suggestion-item"); if (!item) return;
        const id = item.dataset.id;
        if (id && productsDB[id]) { const prod = productsDB[id]; searchInput.value = prod.name; suggestionsBox.classList.remove("active"); const newUrl = `/${prod.category}/${prod.slug}`; navigateTo(newUrl, `Nệm Lê Gia - ${prod.name}`, { type: 'product', productId: id }); }
    });
    document.addEventListener("click", function(e) { if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) { suggestionsBox.classList.remove("active"); } });
    function runSearch(){
      const q=searchInput.value.trim(); if(!q){showToast("Vui lòng nhập từ khóa.",true);return;}
      suggestionsBox.classList.remove("active"); resetAdvanced(); currentSearch=q; currentFilter='all';
      document.querySelectorAll('.filter-btn').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false');});
      navigateTo('/','Trang chủ - Nệm Lê Gia',{type:'home',search:q});
      document.getElementById('productListTitle').scrollIntoView({block:'center'});
    }
    document.getElementById("searchBtn").addEventListener("click",runSearch);
    searchInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();runSearch();}if(e.key==='Escape')suggestionsBox.classList.remove("active");});

    document.getElementById("stickyCartBtn")?.addEventListener("click", () => navigateTo('/gio-hang', 'Giỏ hàng - Nệm Lê Gia', { type: 'cart' }));
    document.getElementById("cartIcon")?.addEventListener("click", openMiniCart);
    document.getElementById("cartIcon")?.addEventListener("keydown", function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMiniCart(); }
    });
    // One event per click, including links in dynamically rendered product and project views.
    function measureContact(event){
        if(skipStats||(!analyticsAllowed&&!marketingAllowed))return;
        const link=event.target.closest('a[href],button[onclick]');
        if(!link)return;
        const href=link.getAttribute('href')||'';
        let method;
        if(href.startsWith('tel:')||(!href&&link.getAttribute('onclick')?.includes('tel:0905513984')))method='Call';
        else if(href.startsWith('https://zalo.me/'))method='Zalo';
        else if(href.startsWith('https://m.me/'))method='Messenger';
        else return;
        const group=link.closest('.sticky-buttons')?'mobile':link.closest('.floating-buttons')?'floating':link.closest('footer')?'footer':link.closest('header')?'header':link.closest('#v54ConsultDialog')?'consultation':'content';
        gtag('event','contact_'+method.toLowerCase(),{method,contact_location:group});
        if(marketingAllowed&&typeof fbq==='function')fbq('track','Contact',{content_name:method,content_category:'contact'});
    }
    document.addEventListener('click',measureContact,{capture:true,passive:true});

// Reuse the existing navigation links and product IDs.
function installMobileMenu(){
const line={
 'all':'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 'khuyen-mai':'<path d="M3 4.5A1.5 1.5 0 0 1 4.5 3H12l9 9a1.6 1.6 0 0 1 0 2.2L14.2 21a1.6 1.6 0 0 1-2.2 0l-9-9Z"/><circle cx="7.6" cy="7.6" r="1.35"/>',
 'cao-su-thien-nhien':'<path d="M6.5 17.5C1 10 8.7 4.7 20.5 3.5c.6 10-3.8 19.2-14 14ZM3 21 15.4 9"/>',
 'cao-su-tong-hop':'<path d="m2 7 10-4.7L22 7l-10 4.8ZM2 12l10 4.8 10-4.8M2 17l10 4.8L22 17"/>',
 'bong-ep':'<rect x="2.6" y="4" width="18.8" height="7" rx="2.9"/><rect x="2.6" y="13" width="18.8" height="7" rx="2.9"/><path d="M6.4 7.5h.3m3.7 0h.3M6.4 16.5h.3m3.7 0h.3"/>',
 'lo-xo-tui':'<path d="M4 2.7h16M4 21.3h16M7 3c0 3.4 11 1.4 11 4 0 2.2-12 1.1-12 3.3 0 2.1 12 1.2 12 3.4s-12 1.1-12 3.3c0 2.5 11 .9 11 4"/>',
 'phu-kien':'<path d="M3.5 12c0-3-2.2-6.2-.4-7.3 1.1-.8 3.5.9 8.9.9s7.8-1.7 8.9-.9c1.8 1.1-.4 4.3-.4 7.3s2.2 6.2.4 7.3c-1.1.8-3.5-.9-8.9-.9s-7.8 1.7-8.9.9C1.3 18.2 3.5 15 3.5 12Z"/><path d="M7.5 9q4.5.7 9 0"/>',
 'du-an':'<path d="M2 21h20M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17m0-13h4a1 1 0 0 1 1 1v12M8 7h.2M11.5 7h.2M8 11h.2m3.3 0h.2M8 21v-5.5h3.5V21"/>'
};
const q=s=>document.querySelector(s),nav=q('#mobileNav'),btn=q('#mobileMenuBtn');
const icon=(path,cls='')=>'<svg class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+path+'</svg>';
const arrow=icon('<path d="m6 9 6 6 6-6"/>','arrow');
const names=['Nệm','Dự án','Phụ kiện','Khuyến mãi'];
const signs=['<path d="M2 19v-7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7M2 16h20M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M8 10V8h8v2"/>',line['du-an'],line['phu-kien'],line['khuyen-mai']];
const source=[...nav.children];nav.replaceChildren();
for(let i=0;i<4;i++){
 const group=document.createElement('details');group.className=i===3?'group promo':'group';group.name='lg-shop';group.innerHTML='<summary>'+icon(signs[i])+names[i]+arrow+'</summary><div class=inside></div>';const list=group.lastChild;
 if(i===0){
  source[i].querySelectorAll('.mobile-category-group').forEach((el,j)=>{
   const sub=document.createElement('details');sub.name='lg-material';
   sub.innerHTML='<summary>'+['Cao su thiên nhiên','Cao su tổng hợp','Bông ép','Lò xo túi'][j]+arrow+'</summary><div class=marks></div>';
   const links=[...el.querySelectorAll('a')],all=document.createElement('a');all.href='/danh-muc/'+links[0].getAttribute('href').split('/')[1]+'/';all.dataset.categoryPage=links[0].getAttribute('href').split('/')[1];all.setAttribute('aria-label','Xem tất cả '+sub.querySelector('summary').textContent.toLowerCase());all.innerHTML='Xem tất cả'+icon('<path d="M4 12h16m-6-6 6 6-6 6"/>');sub.lastChild.append(...links,all);list.append(sub)
  })
 }else source[i].querySelectorAll('a').forEach(a=>{a.className='direct';list.append(a)});
 nav.append(group)
}
const more=document.createElement('div');more.className='more';source.slice(4).forEach((s,i)=>{let a=s.querySelector('a');a.removeAttribute('style');a.textContent=['Giới thiệu','Tin tức','Hỏi đáp'][i];more.append(a)});nav.append(more)
 const tabs=q('#filterSection');
 for(const key of Object.keys(line)){
    const tab=tabs.querySelector('[data-filter="'+key+'"]');
    tab.insertAdjacentHTML('afterbegin',icon(line[key]));
    tabs.append(tab);
 }
 const menuHeader=btn.closest('header');
 const burger=btn.innerHTML;
 const cross=icon('<path d="m6 6 12 12M6 18 18 6"/>');
 const narrow=matchMedia('(max-width:992px)');
 function sizeMenu(){
    if(!nav.classList.contains('open'))return;
    if(!narrow.matches){closeMenu();return;}
    const available=(window.visualViewport?.height||window.innerHeight)-menuHeader.getBoundingClientRect().bottom;
    nav.style.setProperty('--menu-height',Math.max(80,Math.floor(available))+'px');
 }
 function closeMenu(){
    if(!nav.classList.contains('open'))return;
    nav.classList.remove('open');
    document.body.classList.remove('lg-menu');
    btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-label','Mở menu điều hướng');
    btn.innerHTML=burger;
    nav.querySelectorAll('details[open]').forEach(d=>d.open=false);
 }
 btn.addEventListener('click',()=>{
    if(nav.classList.contains('open')){closeMenu();return;}
    nav.classList.add('open');
    document.body.classList.add('lg-menu');
    btn.setAttribute('aria-expanded','true');
    btn.setAttribute('aria-label','Đóng menu');
    btn.innerHTML=cross;
    nav.scrollTop=0;
    sizeMenu();
 });
 nav.addEventListener('click',event=>{
    const summary=event.target.closest('summary');
    if(!summary)return;
    const group=summary.parentElement;
    for(const other of group.parentElement.children){
        if(other!==group&&other.open)other.open=false;
    }
    if(group.open)group.querySelectorAll('details[open]').forEach(d=>d.open=false);
    requestAnimationFrame(()=>{
        if(!group.open)return;
        const top=nav.getBoundingClientRect().top;
        const y=summary.getBoundingClientRect().top;
        if(y<top||group.getBoundingClientRect().bottom>top+nav.clientHeight)nav.scrollTop+=y-top;
    });
 });
 nav.addEventListener('focusout',()=>requestAnimationFrame(()=>{
    if(!menuHeader.contains(document.activeElement)&&document.activeElement!==document.body)closeMenu();
 }));
 document.addEventListener('pointerdown',e=>{
    if(nav.classList.contains('open')&&!nav.contains(e.target)&&!btn.contains(e.target)){
        if(menuHeader.contains(e.target))closeMenu();
    }
 });
 document.addEventListener('click',e=>{
    if(!nav.contains(e.target)&&!btn.contains(e.target)&&!e.composedPath().includes(btn))closeMenu();
 });
 window.addEventListener('popstate',closeMenu);
 window.addEventListener('resize',sizeMenu,{passive:true});
 window.visualViewport?.addEventListener('resize',sizeMenu,{passive:true});
 return closeMenu;
}
const closeMobileMenu=installMobileMenu();

    document.getElementById("logoHome").addEventListener("click", e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();currentSearch=null;navigateTo('/', 'Trang chủ - Nệm Lê Gia', { type: 'home' });});
    document.getElementById("logoHome").addEventListener("keydown", function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateTo('/', 'Trang chủ - Nệm Lê Gia', { type: 'home' }); }
    });
    document.getElementById("backToHomeBtn").addEventListener("click", () => {currentSearch=null;navigateTo('/', 'Trang chủ - Nệm Lê Gia', { type: 'home' });});
    document.getElementById("backToHomeFromCart").addEventListener("click", () => navigateTo('/', 'Trang chủ - Nệm Lê Gia', { type: 'home' }));
    document.getElementById('heroAdvisor').addEventListener('click',()=>document.getElementById('openAdvisor').click());
    document.getElementById("heroCta").addEventListener("click", () => {
        document.getElementById("filterSection").scrollIntoView({behavior:"smooth",block:"center"});
    });
    document.querySelectorAll('.mega-col a, #mobileNav a[data-product], .promo-mega-dropdown a, .du-an-mega-dropdown a, .phu-kien-mega-dropdown a').forEach(link => {
        const p=productsDB[link.dataset.product]; if(p)link.href=siteHref('/'+p.category+'/'+p.slug);
        link.addEventListener('click', function(e) {
            if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
            e.preventDefault();
            const id = this.getAttribute('data-product');
            if (id && productsDB[id]) { const prod = productsDB[id]; const newUrl = `/${prod.category}/${prod.slug}`; navigateTo(newUrl, `Nệm Lê Gia - ${prod.name}`, { type: 'product', productId: id }); }
        });
    });

    let quickBuyProduct = null, quickBuySize = null, quickBuyQuantity = 1;
    function openQuickBuyModal() {
        if(hasCartMutationLock())return;
        quickReturnFocus=document.activeElement;
        const prod = productsDB[currentProductId];
        if (prod.category === 'du-an') { showToast("Sản phẩm này vui lòng liên hệ để được tư vấn.", true); return; }
        quickBuyProduct = currentProductId; quickBuySize = currentSize; quickBuyQuantity = currentQuantity;
        showNote61('quickOrderForm',prod.prices[currentSize]*currentQuantity,[{id:currentProductId,quantity:currentQuantity}]);
        document.getElementById('quickSummary').textContent=prod.name+' · '+currentSize+' × '+currentQuantity+' · '+formatPrice(prod.prices[currentSize]*currentQuantity);
        trackInitiateCheckout([{id:currentProductId,size:currentSize,quantity:currentQuantity,price:prod.prices[currentSize]}],prod.prices[currentSize]*currentQuantity);
        document.getElementById('quickName').value = ''; document.getElementById('quickPhone').value = '';
        document.getElementById('quickNotes').value = '';document.querySelector('input[name="quickPayment"][value="COD"]').checked=true;
        document.getElementById('quickBuyModal').style.display = 'flex';
        document.body.style.overflow='hidden';document.getElementById('closeModalBtn').focus({preventScroll:true});
    }
    function closeQuickBuy(){
      if(document.getElementById('quickBuyModal').style.display!=='flex')return;
      document.getElementById('quickBuyModal').style.display='none';document.body.style.overflow='';
      if(quickReturnFocus?.isConnected)quickReturnFocus.focus({preventScroll:true});
      quickReturnFocus=null;
    }
    document.getElementById('closeModalBtn').addEventListener('click',closeQuickBuy);
    window.addEventListener('click', (e) => { if (e.target === document.getElementById('quickBuyModal')) closeQuickBuy(); });
    async function sendOrderRequest(orderData){
      if(!LIVE)return {ok:true};
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),20000);
      try{return await fetch(FORMSPREE_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(orderData),signal:controller.signal});}
      finally{clearTimeout(timer);}
    }
    function lockOrder(){orderInFlight=true; for(const id of ['quickSubmitBtn','orderSubmitBtn'])document.getElementById(id).disabled=true;}
    function unlockOrder(){orderInFlight=false;for(const id of ['quickSubmitBtn','orderSubmitBtn'])document.getElementById(id).disabled=false;}
    function validContact(name,phone,notes,maxNotes){
      return name.length>=2&&name.length<=100&&PHONE_REGEX.test(phone)&&notes.length<=maxNotes;
    }
    async function submitQuickOrder(e) {
        e.preventDefault();
        if(orderInFlight||document.getElementById('quickSubmitBtn').disabled)return;
        if (!quickBuyProduct || !productsDB[quickBuyProduct]) { showToast("Lỗi sản phẩm. Vui lòng thử lại.", true); return; }
        if (!quickBuySize || !productsDB[quickBuyProduct].prices[quickBuySize]) { showToast("Lỗi kích thước. Vui lòng chọn lại.", true); return; }
        const name = document.getElementById('quickName').value.trim().replace(/[\r\n]+/g,' ');
        const phone = normalizePhone(document.getElementById('quickPhone').value);
        const addr = "Sẽ gọi xác nhận"; 
        const payment = document.querySelector('input[name="quickPayment"]:checked').value;
        const notes = document.getElementById('quickNotes').value.trim();
        if (!name || name.length < 2) { showToast("Vui lòng nhập họ tên (ít nhất 2 ký tự).", true); return; }
        if (!phone) { showToast("Vui lòng nhập số điện thoại.", true); return; }
        if (!PHONE_REGEX.test(phone)) { showToast("Số điện thoại không hợp lệ.", true); return; }
        if(!validContact(name,phone,notes,500)||!['COD','Bank'].includes(payment)||!Number.isInteger(quickBuyQuantity)||quickBuyQuantity<1||quickBuyQuantity>MAX_QTY){showToast('Vui lòng kiểm tra lại thông tin đặt hàng.',true);return;}
        const prod = productsDB[quickBuyProduct]; const price = prod.prices[quickBuySize]; const total = price * quickBuyQuantity;
        const orderData = { name, phone, address: addr, payment: payment === 'COD' ? 'Thanh toán khi nhận hàng' : 'Chuyển khoản', notes, items: `${prod.name} (${quickBuySize}) x ${quickBuyQuantity} = ${formatPrice(total)}`, total: formatPrice(total), _subject: `Đơn hàng nhanh từ ${name}` };
        const btn = document.getElementById('quickSubmitBtn');
        lockOrder(); btn.innerHTML = '<span class="spinner"></span> Đang xử lý...';
        try {
            const res = await sendOrderRequest(orderData);
            if (res.ok) { showToast(LIVE ? "Đã gửi yêu cầu. Cửa hàng sẽ liên hệ xác nhận." : "Đã thử xong. Cửa hàng không nhận đơn từ bản xem thử."); closeQuickBuy(); document.getElementById('quickOrderForm').reset(); trackPurchase(Date.now().toString(), total, [{ id: quickBuyProduct, name: prod.name, price: price, quantity: quickBuyQuantity }]); }
            else showToast("Lỗi gửi đơn, thử lại.", true);
        } catch (err) { showToast("Chưa xác nhận được việc gửi yêu cầu. Vui lòng liên hệ cửa hàng trước khi gửi lại.", true); }
        finally { unlockOrder(); btn.innerHTML = 'Gửi yêu cầu đặt hàng'; }
    }
    document.getElementById('quickOrderForm').addEventListener('submit', submitQuickOrder);

    document.getElementById("orderForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        if(orderInFlight||document.getElementById('orderSubmitBtn').disabled)return;
        cart=hydrateCart(cart);
        if(!cart.length){renderCartViewFunc();showToast("Giỏ hàng trống.",true);return;}
        if(cartUpdated){cartUpdated=false;saveCart();renderCartViewFunc();showToast("Giá đã cập nhật, vui lòng kiểm tra lại.",true);return;}
        const name = document.getElementById("fullName").value.trim().replace(/[\r\n]+/g," ");
        const phone = normalizePhone(document.getElementById("phone").value);
        const addr = document.getElementById("address").value.trim();
        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
        const notes = document.getElementById("notes").value.trim();
        if (!name || name.length < 2) { showToast("Vui lòng nhập họ tên (ít nhất 2 ký tự).", true); return; }
        if (!phone) { showToast("Vui lòng nhập số điện thoại.", true); return; }
        if (!PHONE_REGEX.test(phone)) { showToast("Số điện thoại không hợp lệ.", true); return; }
        if (!addr || addr.length < 5) { showToast("Vui lòng nhập địa chỉ giao hàng.", true); return; }
        if(!validContact(name,phone,notes,1000)||addr.length>300||!['COD','Bank'].includes(paymentMethod)){showToast('Vui lòng kiểm tra lại thông tin đặt hàng.',true);return;}
        const orderSnapshot=cart.map(item=>({...item}));
        let orderDetails = orderSnapshot.map(item => `${item.name} (${item.size}) x ${item.quantity} = ${formatPrice(item.price * item.quantity)}`).join('\n');
        const total = cart.reduce((s,i) => s + i.price * i.quantity, 0);
        const orderData = { name, phone, address: addr, payment: paymentMethod === 'COD' ? 'Thanh toán khi nhận hàng' : 'Chuyển khoản', notes, items: orderDetails, total: formatPrice(total), _subject: `Đơn hàng mới từ ${name}` };
        const btn = document.getElementById('orderSubmitBtn');
        lockOrder(); btn.innerHTML = '<span class="spinner"></span> Đang xử lý...';
        try {
            const res = await sendOrderRequest(orderData);
            if (res.ok) {
                showToast(LIVE ? "Đã gửi yêu cầu. Cửa hàng sẽ liên hệ xác nhận." : "Đã thử xong. Cửa hàng không nhận đơn từ bản xem thử.");
                const cartCopy=orderSnapshot;
                const latest=readSavedCart()??cart;
                cart=latest.map(item=>{const ordered=orderSnapshot.find(x=>x.id===item.id&&x.size===item.size);return {...item,quantity:item.quantity-(ordered?.quantity||0)};}).filter(x=>x.quantity>0);
                saveCart(); renderCartViewFunc();
                document.getElementById("orderForm").reset(); document.getElementById("checkoutFormContainer").style.display = "none";
                navigateTo('/', 'Trang chủ - Nệm Lê Gia', { type: 'home' });
                trackPurchase(Date.now().toString(), total, cartCopy);
            } else showToast("Có lỗi xảy ra, thử lại.", true);
        } catch (err) { showToast("Chưa xác nhận được việc gửi yêu cầu. Vui lòng liên hệ cửa hàng trước khi gửi lại.", true); }
        finally { unlockOrder(); btn.innerHTML = 'Gửi yêu cầu đặt hàng'; }
    });
    document.getElementById("proceedToCheckoutBtn").addEventListener("click", function() {
        if (cart.length === 0) showToast("Giỏ hàng trống.", true);
        else { document.getElementById("checkoutFormContainer").style.display = "block"; trackInitiateCheckout(cart,cart.reduce((t,i)=>t+i.price*i.quantity,0)); document.getElementById("fullName").focus(); }
    });
    window.addEventListener('scroll', function() { document.getElementById('backToTopBtn').classList.toggle('show', window.scrollY > 300); });
    document.getElementById('backToTopBtn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    document.getElementById('previewNotice').hidden=LIVE&&!staffTest;
    if(staffTest){
      const info=document.getElementById('previewNotice');
      info.innerHTML='Phiên kiểm tra · Đã tắt thống kê · Đơn hàng vẫn gửi thật · <a href="/?lg_test=0">Thoát</a>';
    }
    if(!LIVE)document.querySelector('meta[name="robots"]').content='noindex, nofollow';
    document.addEventListener('keydown',e=>{
      const quick=document.getElementById('quickBuyModal'),mini=document.getElementById('miniCartDrawer');
      const active=quick.style.display==='flex'?quick:mini.classList.contains('open')?mini:null;
      if(e.key==='Escape'){
        if(document.querySelector('dialog[open]'))return;
        if(active===quick)closeQuickBuy();else if(active===mini)closeMiniCart();else if(document.getElementById('mobileNav').classList.contains('open')){closeMobileMenu();document.getElementById('mobileMenuBtn')?.focus();}
        return;
      }
      if(e.key!=='Tab'||!active)return;
      const focusable=[...active.querySelectorAll('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),a[href]')].filter(el=>el.getClientRects().length);
      if(!focusable.length){e.preventDefault();return;}
      const first=focusable[0],last=focusable[focusable.length-1];
      if(e.shiftKey&&(!active.contains(document.activeElement)||document.activeElement===first)){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&(!active.contains(document.activeElement)||document.activeElement===last)){e.preventDefault();first.focus();}
    });
    // V2.1: filters, comparison and customer advisor.
    const allVariants=Object.values(productsDB).flatMap(p=>Object.keys(p.prices||{}).map(parseVariant).filter(Boolean));
    const beds=[...new Set(allVariants.map(v=>v.bed))].sort((a,b)=>{const x=a.split('x').map(Number),y=b.split('x').map(Number);return x[0]-y[0]||x[1]-y[1];});
    const bedLabel=b=>b.split('x').map(x=>(Number(x)/100).toLocaleString('vi-VN',{maximumFractionDigits:2})+'m').join(' × ');
    for(const id of ['filterBed','advisorBed','compareBed'])for(const bed of beds){const option=document.createElement('option');option.value=bed;option.textContent=bedLabel(bed);document.getElementById(id).appendChild(option);}
    for(const t of [...new Set(allVariants.map(v=>v.thickness).filter(Boolean))].sort((a,b)=>a-b)){const option=document.createElement('option');option.value=t;option.textContent=t+' cm';document.getElementById('filterThickness').appendChild(option);}
    for(const option of document.getElementById('filterThickness').options){if(option.value)document.getElementById('advisorThickness').appendChild(option.cloneNode(true));}
    for(const id of ['filterBed','filterThickness','filterBudget'])document.getElementById(id).addEventListener('change',renderFilteredProducts);
    function resetAdvanced(){for(const id of ['filterBed','filterThickness','filterBudget'])document.getElementById(id).value='';}
    document.getElementById('resetFilters').addEventListener('click',()=>{resetAdvanced();renderFilteredProducts();});
    function renderCompareTray(){
      const tray=document.getElementById('compareTray');tray.hidden=!compareIds.length;document.body.classList.toggle('v21-comparing',!!compareIds.length);
      document.getElementById('compareCount').textContent=compareIds.length+'/3 sản phẩm';
      document.getElementById('compareNames').textContent=compareIds.map(id=>productsDB[id].name).join(' · ');
      document.getElementById('openCompare').disabled=compareIds.length<2;
      const ac=document.getElementById('advisorCompare');ac.disabled=compareIds.length<2;ac.textContent='So sánh mẫu đã chọn ('+compareIds.length+'/3)';
      document.querySelectorAll('[data-compare-id]').forEach(b=>{const active=compareIds.includes(b.dataset.compareId);b.setAttribute('aria-pressed',active);b.textContent=active?(b.classList.contains('v21-compare-toggle')?'✓ Đã chọn':'✓ Đã chọn so sánh'):'+ So sánh';});
    }
    function toggleCompare(id,size){
      if(!Object.prototype.hasOwnProperty.call(productsDB,id)||!Object.keys(productsDB[id].prices||{}).length)return;
      if(compareIds.includes(id)){compareIds.splice(compareIds.indexOf(id),1);compareVariants.delete(id);}
      else if(compareIds.length>=3){showToast('Chỉ so sánh tối đa 3 sản phẩm.',true);return;}
      else{compareIds.push(id);if(size&&Object.prototype.hasOwnProperty.call(productsDB[id].prices,size))compareVariants.set(id,size);}
      renderCompareTray();
      if(document.getElementById('compareDialog').open){if(compareIds.length<2)document.getElementById('compareDialog').close();else renderCompare();}
    }
    document.addEventListener('click',e=>{
      const b=e.target.closest('[data-compare-id]');if(b){toggleCompare(b.dataset.compareId,b.dataset.compareSize||currentSize);return;}
      const close=e.target.closest('[data-close-dialog]');if(close)document.getElementById(close.dataset.closeDialog).close();
      const link=e.target.closest('[data-v21-open]');if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
         e.preventDefault();document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVariant(link.dataset.v21Open,link.dataset.variant||null);
      }
    });
    document.getElementById('clearCompare').addEventListener('click',()=>{compareIds.length=0;compareVariants.clear();renderCompareTray();});
    function renderCompare(){
      const bed=document.getElementById('compareBed').value;
      const columns=compareIds.map(id=>{
        const p=productsDB[id],sizes=matchingVariants(p,{bed}),size=sizes.includes(compareVariants.get(id))?compareVariants.get(id):sizes[0];
        if(size)compareVariants.set(id,size);
        return {id,p,sizes,size};
      });
      const comparable=!!bed&&columns.every(c=>c.size);
      const prices=columns.filter(c=>c.size).map(c=>c.p.prices[c.size]);
      const lowest=Math.min(...prices);
      document.getElementById('compareSummary').textContent=comparable?'Cùng kích thước giường '+bedLabel(bed)+' · Chênh lệch giá '+formatPrice(Math.max(...prices)-lowest)+'. Độ dày có thể khác nhau.':'Chọn cùng kích thước giường để đối chiếu giá. Nếu mẫu không có kích thước đó, bảng sẽ không xếp giá.';
      const row=(label,fn)=>`<tr><th scope="row">${label}</th>${columns.map(c=>'<td>'+fn(c)+'</td>').join('')}</tr>`;
      document.getElementById('compareResults').innerHTML=`<table class="v21-table"><thead><tr><th scope="col">Tiêu chí</th>${columns.map(({id,p})=>`<th scope="col"><img src="${displayThumb(p.img)}" alt="" width="160" height="120" loading="lazy" decoding="async"><strong>${p.name}</strong><button class="v21-text" data-compare-id="${id}" type="button" aria-label="Bỏ ${p.name} khỏi so sánh">✓ Đã chọn so sánh</button></th>`).join('')}</tr></thead><tbody>
      ${row('Dòng nệm',c=>categoryLabel(c.p.category))}
      ${row('Biến thể',c=>c.sizes.length?`<select aria-label="Kích thước ${c.p.name}" data-compare-variant="${c.id}">${c.sizes.map(s=>`<option value="${s}" ${s===c.size?'selected':''}>${s}</option>`).join('')}</select>`:'Không có kích thước này')}
      ${row('Giá bán',c=>c.size?`<strong class="v21-price">${formatPrice(c.p.prices[c.size])}</strong>`:'—')}
      ${row('Tiết kiệm',c=>c.size&&c.p.oldPrices?.[c.size]?formatPrice(c.p.oldPrices[c.size]-c.p.prices[c.size]):'—')}
      ${row('So với giá thấp nhất',c=>comparable?(c.p.prices[c.size]===lowest?'Giá thấp nhất cùng cỡ':'+ '+formatPrice(c.p.prices[c.size]-lowest)):'—')}
      ${row('Giá gốc',c=>c.size&&c.p.oldPrices?.[c.size]?formatPrice(c.p.oldPrices[c.size]):'—')}
      ${row('Chiết khấu',c=>c.p.discountPercent!=null?c.p.discountPercent+'%':'—')}
      ${row('Độ dày',c=>c.size&&parseVariant(c.size)?.thickness?parseVariant(c.size).thickness+' cm':'Chưa có thông tin')}
      ${row('Bảo hành',c=>{const m=String(c.p.desc||'').match(/bảo hành(?: chính hãng)?(?: lên đến)?\s*(\d+\s*năm)/i);return m?m[1]:'Liên hệ xác nhận';})}
      ${row('Xem sản phẩm',c=>c.size?`<a class="v21-primary" href="${siteHref(productPath(c.id,c.size))}" data-v21-open="${c.id}" data-variant="${c.size}">Xem chi tiết</a>`:'—')}
      </tbody></table>`;
    }
    document.getElementById('openCompare').addEventListener('click',()=>{
      if(compareIds.length<2)return;
      const first=compareVariants.get(compareIds[0]);
      document.getElementById('compareBed').value=document.getElementById('filterBed').value||(first?parseVariant(first)?.bed:'')||'';
      renderCompare();document.getElementById('compareDialog').showModal();
    });
    document.getElementById('compareBed').addEventListener('change',renderCompare);
    document.getElementById('compareResults').addEventListener('change',e=>{if(e.target.dataset.compareVariant){const id=e.target.dataset.compareVariant;compareVariants.set(id,e.target.value);renderCompare();document.querySelector('[data-compare-variant="'+id+'"]')?.focus();}});
    // Only explicit medium-firm wording is used for a catalog-backed comfort match.
    function comfortEvidence(p,pref){
      if(pref==='medium')return /độ cứng vừa phải/i.test(p.desc||'');
      if(pref==='soft')return /cảm giác nằm mềm mại|độ mềm của nệm/i.test(p.desc||'');
      if(pref==='firm')return /độ cứng cao|nệm cứng chắc/i.test(p.desc||'');
      return false;
    }
    function advisorMatches({bed,budget,category,firmness,thickness,sort}){
      return Object.entries(productsDB).filter(([id,p])=>!['du-an','phu-kien'].includes(p.category)&&(!category||p.category===category)).map(([id,p])=>{
        const sizes=matchingVariants(p,{bed,thickness,max:budget,inclusiveMax:true});
        return {id,p,size:sizes[0],comfort:comfortEvidence(p,firmness)};
      }).filter(c=>c.size).sort((a,b)=>Number(b.comfort)-Number(a.comfort)||(sort==="discount"?b.p.discountPercent-a.p.discountPercent:0)||a.p.prices[a.size]-b.p.prices[b.size]);
    }
    document.getElementById('openAdvisor').addEventListener('click',()=>{
      const b=document.getElementById('filterBed').value;if(b)document.getElementById('advisorBed').value=b;
      document.getElementById('advisorDialog').showModal();
    });
    document.getElementById('advisorForm').addEventListener('submit',e=>{
      e.preventDefault();
      const val=id=>document.getElementById(id).value;
      const opts={bed:val('advisorBed'),budget:val('advisorBudget')==='any'?Infinity:Number(val('advisorBudget')),category:val('advisorCategory'),firmness:val('advisorFirmness'),thickness:val('advisorThickness'),sort:val('advisorSort')};
      if(!opts.bed||!opts.budget)return;
      const matches=advisorMatches(opts);
      const result=document.getElementById('advisorResults');
      if(matches.length){
        result.innerHTML=`<h3>${matches.length} mẫu đúng kích thước và ngân sách</h3><p class="v21-note">${opts.firmness?'Ưu tiên mô tả cảm giác nằm phù hợp; vẫn cần nằm thử.':(opts.sort==='discount'?'Sắp xếp theo chiết khấu.':'Sắp xếp theo giá từ thấp.')} Mỗi mẫu hiển thị biến thể phù hợp rẻ nhất.</p><div class="v21-advisor-results">${matches.map(c=>`<article><img src="${displayThumb(c.p.img)}" alt="" width="90" height="90" loading="lazy" decoding="async"><div><strong>${c.p.name}</strong><p>${c.size}</p><span class="v41-advisor-price">${formatPrice(c.p.prices[c.size])}</span>${Number.isFinite(opts.budget)?`<small>Còn ${formatPrice(opts.budget-c.p.prices[c.size])} so với ngân sách</small>`:''}${opts.firmness?`<p><small>${c.comfort?'Mô tả phù hợp cảm giác ưu tiên':'Cần xác nhận cảm giác nằm'}</small></p>`:''}<div class="v41-advisor-controls"><a href="${siteHref(productPath(c.id,c.size))}" data-v21-open="${c.id}" data-variant="${c.size}">Xem chi tiết →</a><button type="button" class="v21-compare-toggle" data-compare-id="${c.id}" data-compare-size="${c.size}" aria-pressed="false">+ So sánh</button></div></div></article>`).join('')}</div>`;
      }else{
        const candidates=advisorMatches({...opts,budget:Infinity});
        const min=candidates.length?Math.min(...candidates.map(c=>c.p.prices[c.size])):null;
        result.innerHTML=`<div class="v41-callout"><strong>Chưa có mẫu khớp đủ lựa chọn.</strong><p>${min!==null&&Number.isFinite(opts.budget)&&min>opts.budget?'Mức giá thấp nhất đúng kích thước và loại đã chọn là '+formatPrice(min)+'.':'Hãy thử chọn độ dày hoặc dòng nệm khác.'}</p></div>`;
      }
      renderCompareTray();
      result.scrollIntoView({block:'nearest',behavior:'instant'});
    });
    document.getElementById('advisorCompare').addEventListener('click',()=>{
      if(compareIds.length<2)return;
      document.getElementById('advisorDialog').close();
      document.getElementById('compareBed').value=document.getElementById('advisorBed').value;
      renderCompare();document.getElementById('compareDialog').showModal();
    });
    // Changing criteria clears stale results until the next explicit search.
    document.getElementById('advisorForm').addEventListener('change',()=>{document.getElementById('advisorResults').textContent='';});
    document.getElementById('logoHome').href=siteHref('/');
    const pages={'/gioi-thieu':'about','/tin-tuc':'blog','/hoi-dap':'faq'};
    document.querySelectorAll('[data-page]').forEach(a=>{const path=a.dataset.page;a.href=siteHref(path);a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigateTo(path,ROUTE_META[path].title,{type:pages[path]});});});
    document.querySelectorAll('[data-category-page]').forEach(a=>{const cat=a.dataset.categoryPage;a.href=siteHref('/danh-muc/'+cat);a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigateTo('/danh-muc/'+cat,categoryLabel(cat),{type:'category',category:cat});});});
    function openTrackingSettings(){document.getElementById('allowAnalytics').checked=analyticsAllowed;document.getElementById('allowMarketing').checked=marketingAllowed;document.getElementById('trackingDialog').showModal();}
    function saveTrackingChoice(a,m){
      if(skipStats)return;
      const wasA=analyticsAllowed,wasM=marketingAllowed;analyticsAllowed=a;marketingAllowed=m;choiceSaved=true;
      try{localStorage.setItem(CONSENT_KEY,JSON.stringify({analytics:a,marketing:m}));}catch(e){}
      initTracking();document.getElementById('trackingBanner').hidden=true;
      if(document.getElementById('trackingDialog').open)document.getElementById('trackingDialog').close();
      if(a&&!wasA){
        const page={page_title:document.title,page_location:SEO_BASE+canonicalPath(getCleanPath())};
        gtag('set',page);
        gtag('event','page_view',page);
      }
      if(m&&!wasM&&typeof fbq!=='undefined')fbq('track','PageView');
    }
    if(!skipStats){
      document.getElementById('trackingSettings').hidden=false;document.getElementById('trackingBanner').hidden=choiceSaved;
      // Respect consent changes or revocation made in another tab.
      window.addEventListener('storage',e=>{
        if(e.storageArea!==localStorage || (e.key!==CONSENT_KEY&&e.key!==null))return;
        let choice=null;try{choice=JSON.parse(localStorage.getItem(CONSENT_KEY));}catch(err){}
        choiceSaved=!!(choice&&typeof choice.analytics==='boolean'&&typeof choice.marketing==='boolean');
        analyticsAllowed=choiceSaved&&choice.analytics;marketingAllowed=choiceSaved&&choice.marketing;
        initTracking();document.getElementById('trackingBanner').hidden=choiceSaved;
        document.getElementById('allowAnalytics').checked=analyticsAllowed;
        document.getElementById('allowMarketing').checked=marketingAllowed;
      });
    }
    for(const id of ['trackingSettings','trackingBannerOpen'])document.getElementById(id).addEventListener('click',openTrackingSettings);
    for(const id of ['trackingReject','trackingBannerReject'])document.getElementById(id).addEventListener('click',()=>saveTrackingChoice(false,false));
    document.getElementById('trackingAccept').addEventListener('click',()=>saveTrackingChoice(true,false));
    document.getElementById('trackingSave').addEventListener('click',()=>saveTrackingChoice(document.getElementById('allowAnalytics').checked,document.getElementById('allowMarketing').checked));
    loadRouteFromPath(); updateCartCount(); pageTracking();
    function showLinkedPolicy(){
        if (location.hash==='#policy-giao-hang' && getCleanPath()==='/gioi-thieu') openPolicy('giao-hang');
    }
    showLinkedPolicy();
    window.addEventListener('hashchange',showLinkedPolicy);
    if(cartUpdated){saveCart();showToast("Giá trong giỏ đã được cập nhật theo bảng giá mới.",true);}


    // V5.9: allow native keyboard scrolling without bottom action overlays.
    const v59Touch=window.matchMedia('(hover:none) and (pointer:coarse)');
    function v59Viewport(){
      const el=document.activeElement;
      const editing=v59Touch.matches&&!!el&&el.matches('input:not([type]),input[type=text],input[type=search],input[type=tel],input[type=email],input[type=number],input[type=url],input[type=password],textarea,[contenteditable=true]');
      document.body.classList.toggle('v59-editing',editing);
      const vv=window.visualViewport;
      if(editing&&vv){
        document.documentElement.style.setProperty('--v59-visible-height',Math.floor(vv.height)+'px');
        document.documentElement.style.setProperty('--v59-keyboard-offset',Math.max(0,Math.floor(window.innerHeight-vv.height-vv.offsetTop))+'px');
      }else{
        document.documentElement.style.removeProperty('--v59-visible-height');
        document.documentElement.style.removeProperty('--v59-keyboard-offset');
      }
    }
    document.addEventListener('focusin',v59Viewport);
    document.addEventListener('focusout',()=>requestAnimationFrame(v59Viewport));
    window.addEventListener('resize',v59Viewport,{passive:true});
    if(window.visualViewport)window.visualViewport.addEventListener('resize',v59Viewport,{passive:true});

    // Native details keep footer navigation functional without scripting.
    const v60FooterMedia=window.matchMedia('(max-width:768px)');
    function v60FooterLayout(){document.querySelectorAll('.v60-footer-group').forEach(d=>d.open=!v60FooterMedia.matches);}
    v60FooterLayout();
    if(v60FooterMedia.addEventListener)v60FooterMedia.addEventListener('change',v60FooterLayout);
    else if(v60FooterMedia.addListener)v60FooterMedia.addListener(v60FooterLayout);
    document.getElementById('v60FooterTop').addEventListener('click',()=>document.getElementById('backToTopBtn').click());
    const v60OfficialBadge=document.querySelector('.v55-footer-confirm img');
    if(v60OfficialBadge.complete&&!v60OfficialBadge.naturalWidth)v60OfficialBadge.hidden=true;
    if('IntersectionObserver' in window){
      new IntersectionObserver(entries=>document.body.classList.toggle('v60-footer-visible',entries[0].isIntersecting)).observe(document.querySelector('.v55-footer'));
      const visibleBuy=new Set(), observer=new IntersectionObserver(entries=>{for(const x of entries){if(x.isIntersecting)visibleBuy.add(x.target);else visibleBuy.delete(x.target);}document.body.classList.toggle('v60-buy-visible',visibleBuy.size>0);});
      observer.observe(document.getElementById('detailView'));observer.observe(document.getElementById('cartView'));
    }
