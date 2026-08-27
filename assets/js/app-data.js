/**
 * LOMBOK IDJO MADIUN - Central Data Engine & State Store
 * Shared data across Menu, QR Table Ordering, Calendar Reservation, and Admin Dashboard
 */

(function (window) {
  'use strict';

  // 1. KATALOG MENU LENGKAP LOMBOK IDJO
  const INITIAL_MENU_ITEMS = [
    // AYAM & BEBEK
    {
      id: 'm-ayam-01',
      name: 'Ayam Goreng + Lalap Sambal Idjo',
      category: 'ayam',
      categoryLabel: 'Ayam & Bebek',
      price: 28000,
      formattedPrice: 'Rp 28.000',
      portion: 'Paha / Dada',
      desc: 'Pilihan paha atau dada ayam muda goreng gurih renyah disajikan dengan ulekan sambal ijo khas Lombok Idjo dan lalapan segar.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfQCksFxi_YCCnGIWy5hdpSzkhrQK6erjIGfz0aFfVUAhA-3gNwyw1S9H1JJsIvhv_KxN4ghbw1_1N3TetXZYm6icjrLVVYcPgsj7XjxAsMFL-XkcfJRYiMdDbZaoGimFi28puYXXBDDJ3Qq2jRH9jwWi1o40gEqPpB4WVCRkSFKePSGmiAcncKzKZbOaepv0OYvcgP7fw5Lfo-nu65Vf3oA5Dxm_QpkGrSjmcHEV1PBc3erb6-BdiaQ',
      tag: 'Signature',
      spicy: 2,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-ayam-02',
      name: 'Ayam Bakar Kecap + Sambal Bawang',
      category: 'ayam',
      categoryLabel: 'Ayam & Bebek',
      price: 29000,
      formattedPrice: 'Rp 29.000',
      portion: 'Paha / Dada',
      desc: 'Ayam bakar bumbu kecap manis legit dipadu sambal bawang uleg pedas nampol dan aroma bakaran khas arang batok.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChgyJSx_M0Kzudh-zxAHAd9OPivYBJkUHAxUdosteoCWc93ukl9IxZf519qsAG2I3aSLDQtVxmXUqvepoxtj5hKtEuIVcXFmCF9HasK7uJu-1J2gJbXCybYqkrvAWDA56cy7ww_5pkJU0nHzxwBknfCYkAr09_m7Wjoa7og0B4D9C766tQ-rV7cx3VQfJDUSHLc2-8W_9qZWzLE2XeUKqOJlwj-W7yojDKNHdjG_4nvbRvsGF7QHBLpQ',
      tag: 'Bakar Legit',
      spicy: 3,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-ayam-03',
      name: 'Ayam Ingkung Goreng (1 Ekor)',
      category: 'ayam',
      categoryLabel: 'Ayam & Bebek',
      price: 120000,
      formattedPrice: 'Rp 120.000',
      portion: 'Porsi 4-5 Orang',
      desc: 'Satu ekor ayam kampung utuh empuk dimasak ungkep bumbu rempah Jawa, digoreng garing di luar juicy di dalam, lengkap dengan lalap sambal ijo.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfQCksFxi_YCCnGIWy5hdpSzkhrQK6erjIGfz0aFfVUAhA-3gNwyw1S9H1JJsIvhv_KxN4ghbw1_1N3TetXZYm6icjrLVVYcPgsj7XjxAsMFL-XkcfJRYiMdDbZaoGimFi28puYXXBDDJ3Qq2jRH9jwWi1o40gEqPpB4WVCRkSFKePSGmiAcncKzKZbOaepv0OYvcgP7fw5Lfo-nu65Vf3oA5Dxm_QpkGrSjmcHEV1PBc3erb6-BdiaQ',
      tag: '1 Ekor Utuh',
      spicy: 2,
      isAvailable: true,
      isPopular: false
    },
    {
      id: 'm-ayam-04',
      name: 'Ayam Ingkung Bakar (1 Ekor)',
      category: 'ayam',
      categoryLabel: 'Ayam & Bebek',
      price: 125000,
      formattedPrice: 'Rp 125.000',
      portion: 'Porsi 4-5 Orang',
      desc: 'Satu ekor ayam utuh dibakar harum dengan olesan bumbu kecap rempah gurih manis meresap hingga ke serat daging.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChgyJSx_M0Kzudh-zxAHAd9OPivYBJkUHAxUdosteoCWc93ukl9IxZf519qsAG2I3aSLDQtVxmXUqvepoxtj5hKtEuIVcXFmCF9HasK7uJu-1J2gJbXCybYqkrvAWDA56cy7ww_5pkJU0nHzxwBknfCYkAr09_m7Wjoa7og0B4D9C766tQ-rV7cx3VQfJDUSHLc2-8W_9qZWzLE2XeUKqOJlwj-W7yojDKNHdjG_4nvbRvsGF7QHBLpQ',
      tag: '1 Ekor Bakar',
      spicy: 2,
      isAvailable: true,
      isPopular: false
    },
    {
      id: 'm-ayam-05',
      name: 'Bebek Kremes (Paha / Dada)',
      category: 'ayam',
      categoryLabel: 'Ayam & Bebek',
      price: 36000,
      formattedPrice: 'Rp 36.000',
      portion: 'Porsi 1 Orang',
      desc: 'Daging bebek empuk tanpa bau amis dengan taburan kremesan renyah gurih dan sambal korek pedas segar.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGMbuyFtGHJoZ0DViuWM4Mi5jCOEWvPp4216b4Sf3CiNvggbwhhoaFqpQwYNDX2F9nrDuRuyT0N4M_zf7Ri4YPrlbvK0da79LeH_6CWVZNqZti8f2ti6zV-y59fImA8c2UfYKH_sq2LqyYlRfnEfcZzmHlkKgPrwhE_bSR3Mhvcw81EhibvbvA_nAidIoDL9EDNkHqaMS-mq1w-naZsYcDs89ZDnGkB_GPlbnK7K873IdmyJfhMwbB1g',
      tag: 'Bebek Gurih',
      spicy: 2,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-ayam-06',
      name: 'Garang Asem Ayam Segar',
      category: 'ayam',
      categoryLabel: 'Ayam & Bebek',
      price: 36000,
      formattedPrice: 'Rp 36.000',
      portion: 'Porsi 1-2 Orang',
      desc: 'Olahan ayam berkuah santan encer asam pedas segar belimbing wuluh dan tomat hijau dibungkus daun pisang kukus autentik.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMxlm98x0AMyHaaWgPQYJ23v8TMmabBrqHBjN25KF99BrBZV7KLdT3z4fiN--kONeFnIGzS8h9Yjaz9K1fDGAydy7aPBRi124V1KtNnatnAEyEpSX3njvu4o7RLXmZF9kAXYhcBiuMWBibF8MUAriOjKr-Xju0jPPQDqgcwTY845uUr7u-4x8YcwBWsxF3Fi7ztSjToB4Uk5fz7wB-Kg-6RKmjrGGrx35oSQoqY43RtalOd5z8Ughaxg',
      tag: 'Kuah Segar',
      spicy: 2,
      isAvailable: true,
      isPopular: false
    },

    // IKAN & SEAFOOD
    {
      id: 'm-ikan-01',
      name: 'Gurame Bakar Madu',
      category: 'ikan',
      categoryLabel: 'Ikan & Seafood',
      price: 105000,
      formattedPrice: 'Rp 105.000',
      portion: 'Porsi 3-4 Orang (6-7 Ons)',
      desc: 'Gurame segar pilihan dibakar dengan olesan madu hutan asli menghasilkan karamelisasi legit gurih sempurna tanpa rasa amis.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6SNibtW2sJ75rp8xF2ahB0upzzui6F-DoQbZ5LmNrPKxl-78kUhhky-yHfrLacvH7CgAcMQekFm94tk8GirD6D9kdnYsEvW8VAs2-OMPpGkGCtea_sQz2YjkuYBDGPPn2GI73p0XeY9i7mAbss0yLytYHNAo0jZ9qdW1K1IuDqLbFNEz2Q8hhnUe08qN-JX87x9JAU58_aswgcv0mQmEXcQ8PmeFUR-HtmdJhgO6CvxMRzdCfBHti6w',
      tag: 'Favorit Keluarga',
      spicy: 0,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-ikan-02',
      name: 'Gurame Terbang Sambal Pencit',
      category: 'ikan',
      categoryLabel: 'Ikan & Seafood',
      price: 105000,
      formattedPrice: 'Rp 105.000',
      portion: 'Porsi 3-4 Orang (6-7 Ons)',
      desc: 'Gurame digoreng mengembang renyah keemasan disajikan dengan irisan mangga muda (pencit) segar asam pedas menggugah selera.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6SNibtW2sJ75rp8xF2ahB0upzzui6F-DoQbZ5LmNrPKxl-78kUhhky-yHfrLacvH7CgAcMQekFm94tk8GirD6D9kdnYsEvW8VAs2-OMPpGkGCtea_sQz2YjkuYBDGPPn2GI73p0XeY9i7mAbss0yLytYHNAo0jZ9qdW1K1IuDqLbFNEz2Q8hhnUe08qN-JX87x9JAU58_aswgcv0mQmEXcQ8PmeFUR-HtmdJhgO6CvxMRzdCfBHti6w',
      tag: 'Goreng Renyah',
      spicy: 3,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-ikan-03',
      name: 'Gurame Asam Manis Spesial',
      category: 'ikan',
      categoryLabel: 'Ikan & Seafood',
      price: 110000,
      formattedPrice: 'Rp 110.000',
      portion: 'Porsi 3-4 Orang',
      desc: 'Gurame fillet krispi disiram saus asam manis segar dengan potongan nanas, wortel, dan paprika renyah.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6SNibtW2sJ75rp8xF2ahB0upzzui6F-DoQbZ5LmNrPKxl-78kUhhky-yHfrLacvH7CgAcMQekFm94tk8GirD6D9kdnYsEvW8VAs2-OMPpGkGCtea_sQz2YjkuYBDGPPn2GI73p0XeY9i7mAbss0yLytYHNAo0jZ9qdW1K1IuDqLbFNEz2Q8hhnUe08qN-JX87x9JAU58_aswgcv0mQmEXcQ8PmeFUR-HtmdJhgO6CvxMRzdCfBHti6w',
      tag: 'Asam Manis',
      spicy: 1,
      isAvailable: true,
      isPopular: false
    },

    // SAPI & SUP
    {
      id: 'm-sapi-01',
      name: 'Sop Buntut Sapi Rempah',
      category: 'sapi',
      categoryLabel: 'Sapi & Sup',
      price: 58000,
      formattedPrice: 'Rp 58.000',
      portion: 'Porsi 1-2 Orang',
      desc: 'Buntut sapi lokal pilihan empuk berkuah kaldu bening kaya rempah pala, cengkih, dan kayu manis. Ditemani emping dan sambal rawit.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMxlm98x0AMyHaaWgPQYJ23v8TMmabBrqHBjN25KF99BrBZV7KLdT3z4fiN--kONeFnIGzS8h9Yjaz9K1fDGAydy7aPBRi124V1KtNnatnAEyEpSX3njvu4o7RLXmZF9kAXYhcBiuMWBibF8MUAriOjKr-Xju0jPPQDqgcwTY845uUr7u-4x8YcwBWsxF3Fi7ztSjToB4Uk5fz7wB-Kg-6RKmjrGGrx35oSQoqY43RtalOd5z8Ughaxg',
      tag: 'Best Seller Sup',
      spicy: 1,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-sapi-02',
      name: 'Empal Penyet Sambal Korek',
      category: 'sapi',
      categoryLabel: 'Sapi & Sup',
      price: 34000,
      formattedPrice: 'Rp 34.000',
      portion: 'Porsi 1 Orang',
      desc: 'Daging sapi pilihan empuk manis gurih yang dipukul memar dan dipenyet langsung di atas cobek tanah liat dengan sambal korek panas.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChgyJSx_M0Kzudh-zxAHAd9OPivYBJkUHAxUdosteoCWc93ukl9IxZf519qsAG2I3aSLDQtVxmXUqvepoxtj5hKtEuIVcXFmCF9HasK7uJu-1J2gJbXCybYqkrvAWDA56cy7ww_5pkJU0nHzxwBknfCYkAr09_m7Wjoa7og0B4D9C766tQ-rV7cx3VQfJDUSHLc2-8W_9qZWzLE2XeUKqOJlwj-W7yojDKNHdjG_4nvbRvsGF7QHBLpQ',
      tag: 'Cobek Penyet',
      spicy: 3,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-sapi-03',
      name: 'Rawon Sapi Daging Empuk',
      category: 'sapi',
      categoryLabel: 'Sapi & Sup',
      price: 45000,
      formattedPrice: 'Rp 45.000',
      portion: 'Porsi 1 Orang',
      desc: 'Rawon kuah kluwek hitam pekat khas Jawa Timur dengan potongan daging sengkel empuk, tauge pendek, telur asin, dan sambal terasi.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMxlm98x0AMyHaaWgPQYJ23v8TMmabBrqHBjN25KF99BrBZV7KLdT3z4fiN--kONeFnIGzS8h9Yjaz9K1fDGAydy7aPBRi124V1KtNnatnAEyEpSX3njvu4o7RLXmZF9kAXYhcBiuMWBibF8MUAriOjKr-Xju0jPPQDqgcwTY845uUr7u-4x8YcwBWsxF3Fi7ztSjToB4Uk5fz7wB-Kg-6RKmjrGGrx35oSQoqY43RtalOd5z8Ughaxg',
      tag: 'Khas Jatim',
      spicy: 1,
      isAvailable: true,
      isPopular: false
    },

    // SAYURAN SEGAR
    {
      id: 'm-sayur-01',
      name: 'Tumis Kangkung Belacan Panas',
      category: 'sayuran',
      categoryLabel: 'Sayuran Segar',
      price: 18000,
      formattedPrice: 'Rp 18.000',
      portion: 'Porsi 2-3 Orang',
      desc: 'Kangkung segar dimasak cepat dengan api besar bersama bumbu terasi udang dan irisan cabai merah gurih.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfQCksFxi_YCCnGIWy5hdpSzkhrQK6erjIGfz0aFfVUAhA-3gNwyw1S9H1JJsIvhv_KxN4ghbw1_1N3TetXZYm6icjrLVVYcPgsj7XjxAsMFL-XkcfJRYiMdDbZaoGimFi28puYXXBDDJ3Qq2jRH9jwWi1o40gEqPpB4WVCRkSFKePSGmiAcncKzKZbOaepv0OYvcgP7fw5Lfo-nu65Vf3oA5Dxm_QpkGrSjmcHEV1PBc3erb6-BdiaQ',
      tag: 'Hot Wok',
      spicy: 2,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-sayur-02',
      name: 'Sayur Asem Klentang Khas Idjo',
      category: 'sayuran',
      categoryLabel: 'Sayuran Segar',
      price: 16000,
      formattedPrice: 'Rp 16.000',
      portion: 'Porsi 2-3 Orang',
      desc: 'Sayur asem bening segar dengan labu siam, jagung manis, kacang panjang, melinjo, dan klentang berkuah asam manis segar.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMxlm98x0AMyHaaWgPQYJ23v8TMmabBrqHBjN25KF99BrBZV7KLdT3z4fiN--kONeFnIGzS8h9Yjaz9K1fDGAydy7aPBRi124V1KtNnatnAEyEpSX3njvu4o7RLXmZF9kAXYhcBiuMWBibF8MUAriOjKr-Xju0jPPQDqgcwTY845uUr7u-4x8YcwBWsxF3Fi7ztSjToB4Uk5fz7wB-Kg-6RKmjrGGrx35oSQoqY43RtalOd5z8Ughaxg',
      tag: 'Segar Alami',
      spicy: 1,
      isAvailable: true,
      isPopular: false
    },
    {
      id: 'm-sayur-03',
      name: 'Terong Goreng Crispy Sambal Bawang',
      category: 'sayuran',
      categoryLabel: 'Sayuran Segar',
      price: 15000,
      formattedPrice: 'Rp 15.000',
      portion: 'Porsi 2 Orang',
      desc: 'Irisan terong ungu dibalut tepung berbumbu tipis digoreng garing keemasan dicocol sambal bawang pedas sedap.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGMbuyFtGHJoZ0DViuWM4Mi5jCOEWvPp4216b4Sf3CiNvggbwhhoaFqpQwYNDX2F9nrDuRuyT0N4M_zf7Ri4YPrlbvK0da79LeH_6CWVZNqZti8f2ti6zV-y59fImA8c2UfYKH_sq2LqyYlRfnEfcZzmHlkKgPrwhE_bSR3Mhvcw81EhibvbvA_nAidIoDL9EDNkHqaMS-mq1w-naZsYcDs89ZDnGkB_GPlbnK7K873IdmyJfhMwbB1g',
      tag: 'Camilan & Lauk',
      spicy: 2,
      isAvailable: true,
      isPopular: true
    },

    // PENYET & SAMBAL ULEG
    {
      id: 'm-sambal-01',
      name: 'Sambal Lombok Idjo (Cobek Besar)',
      category: 'sambal',
      categoryLabel: 'Penyet & Sambal Uleg',
      price: 10000,
      formattedPrice: 'Rp 10.000',
      portion: 'Porsi 2-3 Orang',
      desc: 'Sambal khas uleg mendadak dari cabai hijau segar, tomat hijau, terasi matang, dan perasan jeruk limau wangi.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfQCksFxi_YCCnGIWy5hdpSzkhrQK6erjIGfz0aFfVUAhA-3gNwyw1S9H1JJsIvhv_KxN4ghbw1_1N3TetXZYm6icjrLVVYcPgsj7XjxAsMFL-XkcfJRYiMdDbZaoGimFi28puYXXBDDJ3Qq2jRH9jwWi1o40gEqPpB4WVCRkSFKePSGmiAcncKzKZbOaepv0OYvcgP7fw5Lfo-nu65Vf3oA5Dxm_QpkGrSjmcHEV1PBc3erb6-BdiaQ',
      tag: 'Khas Racikan',
      spicy: 3,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-sambal-02',
      name: 'Sambal Bawang Korek Cobek',
      category: 'sambal',
      categoryLabel: 'Penyet & Sambal Uleg',
      price: 10000,
      formattedPrice: 'Rp 10.000',
      portion: 'Porsi 2-3 Orang',
      desc: 'Cabai rawit merah pedas dan bawang putih segar diuleg kasar lalu disiram minyak kelapa panas.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChgyJSx_M0Kzudh-zxAHAd9OPivYBJkUHAxUdosteoCWc93ukl9IxZf519qsAG2I3aSLDQtVxmXUqvepoxtj5hKtEuIVcXFmCF9HasK7uJu-1J2gJbXCybYqkrvAWDA56cy7ww_5pkJU0nHzxwBknfCYkAr09_m7Wjoa7og0B4D9C766tQ-rV7cx3VQfJDUSHLc2-8W_9qZWzLE2XeUKqOJlwj-W7yojDKNHdjG_4nvbRvsGF7QHBLpQ',
      tag: 'Ekstra Pedas',
      spicy: 4,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-sambal-03',
      name: 'Tahu & Tempe Penyet Sambal Idjo',
      category: 'sambal',
      categoryLabel: 'Penyet & Sambal Uleg',
      price: 14000,
      formattedPrice: 'Rp 14.000',
      portion: 'Porsi 2 Orang',
      desc: 'Tahu dan tempe goreng gurih yang dipenyet langsung di atas sambal ijo panas gurih wangi.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGMbuyFtGHJoZ0DViuWM4Mi5jCOEWvPp4216b4Sf3CiNvggbwhhoaFqpQwYNDX2F9nrDuRuyT0N4M_zf7Ri4YPrlbvK0da79LeH_6CWVZNqZti8f2ti6zV-y59fImA8c2UfYKH_sq2LqyYlRfnEfcZzmHlkKgPrwhE_bSR3Mhvcw81EhibvbvA_nAidIoDL9EDNkHqaMS-mq1w-naZsYcDs89ZDnGkB_GPlbnK7K873IdmyJfhMwbB1g',
      tag: 'Penyetan',
      spicy: 2,
      isAvailable: true,
      isPopular: false
    },

    // MINUMAN SEGAR & TRADISIONAL
    {
      id: 'm-minum-01',
      name: 'Es Kelapa Muda Lombok Idjo',
      category: 'minuman',
      categoryLabel: 'Es, Jus & Jamu',
      price: 18000,
      formattedPrice: 'Rp 18.000',
      portion: 'Gelas Jumbo',
      desc: 'Air dan serutan kelapa muda segar murni berpadu sirup pandan idjo alami dan perasan jeruk nipis penyegar tenggorokan.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGMbuyFtGHJoZ0DViuWM4Mi5jCOEWvPp4216b4Sf3CiNvggbwhhoaFqpQwYNDX2F9nrDuRuyT0N4M_zf7Ri4YPrlbvK0da79LeH_6CWVZNqZti8f2ti6zV-y59fImA8c2UfYKH_sq2LqyYlRfnEfcZzmHlkKgPrwhE_bSR3Mhvcw81EhibvbvA_nAidIoDL9EDNkHqaMS-mq1w-naZsYcDs89ZDnGkB_GPlbnK7K873IdmyJfhMwbB1g',
      tag: 'Segar Alami',
      spicy: 0,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-minum-02',
      name: 'Es Sinom Asli Daun Asam',
      category: 'minuman',
      categoryLabel: 'Es, Jus & Jamu',
      price: 12000,
      formattedPrice: 'Rp 12.000',
      portion: 'Gelas Jumbo',
      desc: 'Minuman herba tradisional dari pucuk daun asam muda (sinom), kunyit segar, dan gula aren murni. Sehat & menyegarkan.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChgyJSx_M0Kzudh-zxAHAd9OPivYBJkUHAxUdosteoCWc93ukl9IxZf519qsAG2I3aSLDQtVxmXUqvepoxtj5hKtEuIVcXFmCF9HasK7uJu-1J2gJbXCybYqkrvAWDA56cy7ww_5pkJU0nHzxwBknfCYkAr09_m7Wjoa7og0B4D9C766tQ-rV7cx3VQfJDUSHLc2-8W_9qZWzLE2XeUKqOJlwj-W7yojDKNHdjG_4nvbRvsGF7QHBLpQ',
      tag: 'Tradisional',
      spicy: 0,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-minum-03',
      name: 'Es Teler Spesial Santan Gurih',
      category: 'minuman',
      categoryLabel: 'Es, Jus & Jamu',
      price: 22000,
      formattedPrice: 'Rp 22.000',
      portion: 'Mangkok',
      desc: 'Paduan alpukat mentega matang, nangka manis wangi, kelapa muda, nata de coco, susu kental manis, dan es serut santan gurih.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfQCksFxi_YCCnGIWy5hdpSzkhrQK6erjIGfz0aFfVUAhA-3gNwyw1S9H1JJsIvhv_KxN4ghbw1_1N3TetXZYm6icjrLVVYcPgsj7XjxAsMFL-XkcfJRYiMdDbZaoGimFi28puYXXBDDJ3Qq2jRH9jwWi1o40gEqPpB4WVCRkSFKePSGmiAcncKzKZbOaepv0OYvcgP7fw5Lfo-nu65Vf3oA5Dxm_QpkGrSjmcHEV1PBc3erb6-BdiaQ',
      tag: 'Dessert Segar',
      spicy: 0,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-minum-04',
      name: 'Es Teh Manis Melati Jumbo',
      category: 'minuman',
      categoryLabel: 'Es, Jus & Jamu',
      price: 7000,
      formattedPrice: 'Rp 7.000',
      portion: 'Gelas Jumbo',
      desc: 'Teh tubruk wangi melati asli Jawa yang diseduh pekat dengan gula tebu asli.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGMbuyFtGHJoZ0DViuWM4Mi5jCOEWvPp4216b4Sf3CiNvggbwhhoaFqpQwYNDX2F9nrDuRuyT0N4M_zf7Ri4YPrlbvK0da79LeH_6CWVZNqZti8f2ti6zV-y59fImA8c2UfYKH_sq2LqyYlRfnEfcZzmHlkKgPrwhE_bSR3Mhvcw81EhibvbvA_nAidIoDL9EDNkHqaMS-mq1w-naZsYcDs89ZDnGkB_GPlbnK7K873IdmyJfhMwbB1g',
      tag: 'Klasik',
      spicy: 0,
      isAvailable: true,
      isPopular: false
    },

    // PAKET BOX & NASI
    {
      id: 'm-paket-01',
      name: 'Paket Nasi Kotak Ayam Sambal Idjo',
      category: 'paket',
      categoryLabel: 'Paket Box & Nasi',
      price: 35000,
      formattedPrice: 'Rp 35.000',
      portion: 'Per Kotak',
      desc: 'Nasi putih pulen wangi, 1 potong Ayam Goreng Lombok Idjo, Sambal Idjo, Tahu/Tempe Bacem, Sayur Urap/Tumis, Kerupuk Udang, dan Buah/Air Mineral.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfQCksFxi_YCCnGIWy5hdpSzkhrQK6erjIGfz0aFfVUAhA-3gNwyw1S9H1JJsIvhv_KxN4ghbw1_1N3TetXZYm6icjrLVVYcPgsj7XjxAsMFL-XkcfJRYiMdDbZaoGimFi28puYXXBDDJ3Qq2jRH9jwWi1o40gEqPpB4WVCRkSFKePSGmiAcncKzKZbOaepv0OYvcgP7fw5Lfo-nu65Vf3oA5Dxm_QpkGrSjmcHEV1PBc3erb6-BdiaQ',
      tag: 'Event & Rombongan',
      spicy: 2,
      isAvailable: true,
      isPopular: true
    },
    {
      id: 'm-paket-02',
      name: 'Nasi Bakul Daun Pisang (Porsi 4 Orang)',
      category: 'paket',
      categoryLabel: 'Paket Box & Nasi',
      price: 32000,
      formattedPrice: 'Rp 32.000',
      portion: 'Bakul Bambu 4 Pax',
      desc: 'Nasi putih hangat wangi pandan disajikan dalam bakul bambu anyaman beralas daun pisang segar untuk santap bersama keluarga.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChgyJSx_M0Kzudh-zxAHAd9OPivYBJkUHAxUdosteoCWc93ukl9IxZf519qsAG2I3aSLDQtVxmXUqvepoxtj5hKtEuIVcXFmCF9HasK7uJu-1J2gJbXCybYqkrvAWDA56cy7ww_5pkJU0nHzxwBknfCYkAr09_m7Wjoa7og0B4D9C766tQ-rV7cx3VQfJDUSHLc2-8W_9qZWzLE2XeUKqOJlwj-W7yojDKNHdjG_4nvbRvsGF7QHBLpQ',
      tag: 'Keluarga',
      spicy: 0,
      isAvailable: true,
      isPopular: false
    }
  ];

  // 2. DAFTAR MEJA RESTORAN
  const INITIAL_TABLES = [
    { id: 'meja-01', number: '01', name: 'Meja 01', type: 'Indoor AC', capacity: 4, status: 'occupied', currentOrder: 'ORD-20260827-001' },
    { id: 'meja-02', number: '02', name: 'Meja 02', type: 'Indoor AC', capacity: 4, status: 'available', currentOrder: null },
    { id: 'meja-03', number: '03', name: 'Meja 03', type: 'Indoor AC', capacity: 6, status: 'occupied', currentOrder: 'ORD-20260827-002' },
    { id: 'meja-04', number: '04', name: 'Meja 04', type: 'Indoor AC', capacity: 4, status: 'available', currentOrder: null },
    { id: 'meja-05', number: '05', name: 'Meja 05', type: 'Indoor AC', capacity: 8, status: 'reserved', currentOrder: null },
    { id: 'meja-06', number: '06', name: 'Meja 06', type: 'Indoor AC', capacity: 4, status: 'available', currentOrder: null },
    { id: 'vip-01', number: 'VIP-1', name: 'Ruang VIP Merapi', type: 'VIP Private', capacity: 16, status: 'reserved', currentOrder: null },
    { id: 'vip-02', number: 'VIP-2', name: 'Ruang VIP Lawu', type: 'VIP Private', capacity: 12, status: 'available', currentOrder: null },
    { id: 'gazebo-01', number: 'G-01', name: 'Gazebo Kolam 01', type: 'Semi-Outdoor / Taman', capacity: 6, status: 'available', currentOrder: null },
    { id: 'gazebo-02', number: 'G-02', name: 'Gazebo Kolam 02', type: 'Semi-Outdoor / Taman', capacity: 8, status: 'available', currentOrder: null }
  ];

  // 3. INITIAL SEED ORDERS
  const INITIAL_ORDERS = [
    {
      id: 'ORD-20260827-001',
      tableId: 'meja-01',
      tableName: 'Meja 01',
      customerName: 'Pak Hendro',
      customerPhone: '0812-4455-6677',
      orderTime: '13:15 WIB',
      timestamp: Date.now() - 1000 * 60 * 35,
      status: 'Selesai',
      paymentStatus: 'Lunas (QRIS)',
      notes: 'Sambal dipisah satu, ayam goreng garing.',
      items: [
        { id: 'm-ayam-01', name: 'Ayam Goreng + Lalap Sambal Idjo', price: 28000, quantity: 2, note: 'Paha semua, sambal pisah' },
        { id: 'm-minum-01', name: 'Es Kelapa Muda Lombok Idjo', price: 18000, quantity: 2, note: 'Gula sedikit' },
        { id: 'm-sayur-01', name: 'Tumis Kangkung Belacan Panas', price: 18000, quantity: 1, note: 'Sedang pedas' }
      ],
      subtotal: 92000,
      tax: 9200,
      total: 101200
    },
    {
      id: 'ORD-20260827-002',
      tableId: 'meja-03',
      tableName: 'Meja 03',
      customerName: 'Ibu Ratna & Keluarga',
      customerPhone: '0813-9988-1122',
      orderTime: '13:40 WIB',
      timestamp: Date.now() - 1000 * 60 * 10,
      status: 'Diproses',
      paymentStatus: 'Belum Bayar (Kasir)',
      notes: 'Sajikan makanan jika semua sudah matang bersamaan.',
      items: [
        { id: 'm-ikan-01', name: 'Gurame Bakar Madu', price: 105000, quantity: 1, note: 'Madu melimpah' },
        { id: 'm-sapi-01', name: 'Sop Buntut Sapi Rempah', price: 58000, quantity: 1, note: 'Kuah panas mendidih' },
        { id: 'm-paket-02', name: 'Nasi Bakul Daun Pisang (Porsi 4 Orang)', price: 32000, quantity: 1, note: '-' },
        { id: 'm-minum-02', name: 'Es Sinom Asli Daun Asam', price: 12000, quantity: 3, note: 'Dingin segar' },
        { id: 'm-sambal-02', name: 'Sambal Bawang Korek Cobek', price: 10000, quantity: 1, note: 'Pedas pol' }
      ],
      subtotal: 241000,
      tax: 24100,
      total: 265100
    },
    {
      id: 'ORD-20260827-003',
      tableId: 'gazebo-01',
      tableName: 'Gazebo Kolam 01',
      customerName: 'Dimas Kurniawan',
      customerPhone: '0878-1234-5678',
      orderTime: '13:50 WIB',
      timestamp: Date.now() - 1000 * 60 * 2,
      status: 'Menunggu',
      paymentStatus: 'Belum Bayar',
      notes: 'Minta baby chair 1 ke gazebo.',
      items: [
        { id: 'm-ayam-02', name: 'Ayam Bakar Kecap + Sambal Bawang', price: 29000, quantity: 2, note: 'Dada bakar matang sempurna' },
        { id: 'm-sayur-03', name: 'Terong Goreng Crispy Sambal Bawang', price: 15000, quantity: 1, note: 'Goreng kering' },
        { id: 'm-minum-03', name: 'Es Teler Spesial Santan Gurih', price: 22000, quantity: 2, note: 'Alpukat manis' }
      ],
      subtotal: 95000,
      tax: 9500,
      total: 104500
    }
  ];

  // 4. INITIAL SEED RESERVATIONS
  const INITIAL_RESERVATIONS = [
    {
      id: 'RSV-0827-001',
      name: 'Budi Santoso',
      phone: '0812-3456-7890',
      date: '2026-08-27',
      readableDate: 'Kamis, 27 Agustus 2026',
      time: '18:30',
      timeSlot: '18:30 WIB',
      guests: 4,
      area: 'Area Indoor (AC)',
      event: 'Makan Bersama',
      status: 'Dikonfirmasi',
      notes: 'Minta meja dekat area non-smoking dan disediakan 1 baby chair.'
    },
    {
      id: 'RSV-0827-002',
      name: 'Rina Melati, S.E.',
      phone: '0811-9876-5432',
      date: '2026-08-27',
      readableDate: 'Kamis, 27 Agustus 2026',
      time: '19:00',
      timeSlot: '19:00 WIB',
      guests: 12,
      area: 'Ruang VIP Private',
      event: 'Ulang Tahun',
      status: 'Dikonfirmasi',
      notes: 'Acara ulang tahun keluarga, bawa kue tart sendiri, butuh piring kecil.'
    },
    {
      id: 'RSV-0827-003',
      name: 'Dr. Hendarto',
      phone: '0813-7788-9900',
      date: '2026-08-28',
      readableDate: 'Jumat, 28 Agustus 2026',
      time: '18:00',
      timeSlot: '18:00 WIB',
      guests: 10,
      area: 'Ruang VIP Private',
      event: 'Rapat / Bisnis',
      status: 'Menunggu',
      notes: 'Meeting dokter rumah sakit, butuh stop kontak untuk laptop & layar presentasi.'
    },
    {
      id: 'RSV-0827-004',
      name: 'Agus Hendra',
      phone: '0856-1122-3344',
      date: '2026-08-28',
      readableDate: 'Jumat, 28 Agustus 2026',
      time: '12:30',
      timeSlot: '12:30 WIB',
      guests: 8,
      area: 'Area Semi-Outdoor / Gazebo',
      event: 'Arisan / Kumpul',
      status: 'Dikonfirmasi',
      notes: 'Arisan alumni SMA Madiun, pilih gazebo dekat kolam ikan.'
    },
    {
      id: 'RSV-0827-005',
      name: 'Siti Rahmawati',
      phone: '0878-5544-3322',
      date: '2026-08-29',
      readableDate: 'Sabtu, 29 Agustus 2026',
      time: '19:30',
      timeSlot: '19:30 WIB',
      guests: 2,
      area: 'Area Indoor (AC)',
      event: 'Makan Bersama',
      status: 'Dikonfirmasi',
      notes: 'Meja berdua di sudut yang tenang.'
    }
  ];

  function loadStorage(key, defaultVal) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        localStorage.setItem(key, JSON.stringify(defaultVal));
        return defaultVal;
      }
      return JSON.parse(raw);
    } catch (e) {
      console.warn('Error reading localStorage key', key, e);
      return defaultVal;
    }
  }

  function saveStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      window.dispatchEvent(new CustomEvent('lombok_state_changed', { detail: { key, val } }));
    } catch (e) {
      console.error('Error saving to localStorage', key, e);
    }
  }

  const LombokStore = {
    // 1. MENU
    getMenuItems: function () {
      return loadStorage('lombok_menu_items', INITIAL_MENU_ITEMS);
    },
    getMenuItemById: function (id) {
      return this.getMenuItems().find(m => m.id === id) || null;
    },
    toggleMenuAvailability: function (id) {
      const items = this.getMenuItems();
      const item = items.find(m => m.id === id);
      if (item) {
        item.isAvailable = !item.isAvailable;
        saveStorage('lombok_menu_items', items);
      }
      return items;
    },
    updateMenuItem: function (updatedItem) {
      const items = this.getMenuItems();
      const idx = items.findIndex(m => m.id === updatedItem.id);
      if (idx !== -1) {
        items[idx] = Object.assign({}, items[idx], updatedItem);
        saveStorage('lombok_menu_items', items);
      }
      return items;
    },
    addMenuItem: function (newItem) {
      const items = this.getMenuItems();
      items.push(newItem);
      saveStorage('lombok_menu_items', items);
      return items;
    },

    // 2. TABLES
    getTables: function () {
      return loadStorage('lombok_tables', INITIAL_TABLES);
    },
    getTableById: function (id) {
      const cleanId = (id || '').toLowerCase().trim();
      const tables = this.getTables();
      return tables.find(t => t.id.toLowerCase() === cleanId || t.number.toLowerCase() === cleanId || ('meja-' + t.number.toLowerCase()) === cleanId) || tables[0];
    },
    updateTableStatus: function (id, status) {
      const tables = this.getTables();
      const t = tables.find(item => item.id === id);
      if (t) {
        t.status = status;
        saveStorage('lombok_tables', tables);
      }
      return tables;
    },

    // 3. ORDERS (QR ORDERING & POS)
    getOrders: function () {
      return loadStorage('lombok_orders', INITIAL_ORDERS);
    },
    getOrderById: function (id) {
      return this.getOrders().find(o => o.id === id) || null;
    },
    createOrder: function (orderData) {
      const orders = this.getOrders();
      const now = new Date();
      const dateCode = now.getFullYear().toString() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
      const orderCount = orders.length + 1;
      const orderId = orderData.id || `ORD-${dateCode}-${String(orderCount).padStart(3, '0')}`;

      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} WIB`;

      const newOrder = Object.assign({
        id: orderId,
        orderTime: timeStr,
        timestamp: Date.now(),
        status: 'Menunggu', // Menunggu, Diproses, Siap, Selesai
        paymentStatus: 'Belum Bayar (Kasir)'
      }, orderData);

      orders.unshift(newOrder);
      saveStorage('lombok_orders', orders);

      if (newOrder.tableId) {
        const tables = this.getTables();
        const t = tables.find(item => item.id === newOrder.tableId);
        if (t) {
          t.status = 'occupied';
          t.currentOrder = newOrder.id;
          saveStorage('lombok_tables', tables);
        }
      }

      return newOrder;
    },
    updateOrderStatus: function (id, status) {
      const orders = this.getOrders();
      const o = orders.find(item => item.id === id);
      if (o) {
        o.status = status;
        if (status === 'Selesai') {
          o.paymentStatus = 'Lunas (Kasir)';
          if (o.tableId) {
            const tables = this.getTables();
            const t = tables.find(item => item.id === o.tableId);
            if (t && t.currentOrder === id) {
              t.status = 'available';
              t.currentOrder = null;
              saveStorage('lombok_tables', tables);
            }
          }
        }
        saveStorage('lombok_orders', orders);
      }
      return orders;
    },
    deleteOrder: function (id) {
      let orders = this.getOrders();
      orders = orders.filter(o => o.id !== id);
      saveStorage('lombok_orders', orders);
      return orders;
    },

    // 4. RESERVATIONS
    getReservations: function () {
      return loadStorage('lombok_reservations', INITIAL_RESERVATIONS);
    },
    getReservationById: function (id) {
      return this.getReservations().find(r => r.id === id) || null;
    },
    createReservation: function (rsvData) {
      const rsvs = this.getReservations();
      const now = new Date();
      const monthDayCode = String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
      const rsvCount = rsvs.length + 1;
      const rsvId = rsvData.id || `RSV-${monthDayCode}-${String(rsvCount).padStart(3, '0')}`;

      const newReservation = Object.assign({
        id: rsvId,
        createdAt: Date.now(),
        status: 'Menunggu' // Menunggu, Dikonfirmasi, Selesai, Dibatalkan
      }, rsvData);

      rsvs.unshift(newReservation);
      saveStorage('lombok_reservations', rsvs);
      return newReservation;
    },
    updateReservationStatus: function (id, status) {
      const rsvs = this.getReservations();
      const r = rsvs.find(item => item.id === id);
      if (r) {
        r.status = status;
        saveStorage('lombok_reservations', rsvs);
      }
      return rsvs;
    },
    deleteReservation: function (id) {
      let rsvs = this.getReservations();
      rsvs = rsvs.filter(r => r.id !== id);
      saveStorage('lombok_reservations', rsvs);
      return rsvs;
    },

    // UTILITIES
    formatRupiah: function (num) {
      return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
    },

    resetAllDataToDefault: function () {
      localStorage.setItem('lombok_menu_items', JSON.stringify(INITIAL_MENU_ITEMS));
      localStorage.setItem('lombok_tables', JSON.stringify(INITIAL_TABLES));
      localStorage.setItem('lombok_orders', JSON.stringify(INITIAL_ORDERS));
      localStorage.setItem('lombok_reservations', JSON.stringify(INITIAL_RESERVATIONS));
      window.dispatchEvent(new CustomEvent('lombok_state_changed', { detail: { reset: true } }));
      return true;
    }
  };

  window.LombokStore = LombokStore;

  // Cross-tab Synchronization
  window.addEventListener('storage', function (e) {
    if (e.key && e.key.startsWith('lombok_')) {
      window.dispatchEvent(new CustomEvent('lombok_state_changed', { detail: { key: e.key, val: e.newValue } }));
    }
  });

})(window);
