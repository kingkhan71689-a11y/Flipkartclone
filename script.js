/**
 * FLIPKART PLATFORM - FULL-STACK MARKETPLACE & ENTERPRISE ADMIN ENGINE
 * Features 1,080+ Products across 13 Categories, 90% Big Billion Price Reduction,
 * Indian Celebrity Promotional Campaigns, Voice Search, Search History,
 * Saved Shopping Lists, SuperCoins Loyalty, Gift Cards, 24x7 Support Chat & Admin CRUD.
 */

// ================= CURRENCY & PRICE FORMATTER =================
function formatINR(value) {
  const num = Number(value || 0);
  if (isNaN(num)) return "₹0";
  const rounded = Math.round(num);
  return "₹" + rounded.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

function roundMoney(val) {
  return Math.round(Number(val || 0));
}

function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
window.escapeHTML = escapeHTML;

// ================= REUSABLE PRODUCT IMAGE MAPPING & FALLBACK SYSTEM =================
const CATEGORY_FALLBACK_IMAGES = {
  Mobiles: "https://ts1.mm.bing.net/th?id=OIP.syOrgP6LFiXoGOZFVZ9DCgHaJF&pid=15.1",
  Electronics: "https://ts1.mm.bing.net/th?id=OIP.fQdhx_UZS8ohLJisos57MQHaHa&pid=15.1",
  Fashion: "https://ts1.mm.bing.net/th?id=OIP.ZhSNwUeicK4oX18XL81WywAAAA&pid=15.1",
  Appliances: "https://ts1.mm.bing.net/th?id=OIP.FGE-5DBaTX0mHtEvTtcSawHaHa&pid=15.1",
  Home: "https://ts1.mm.bing.net/th?id=OIP.LXyy5zVgTbUo_L0FeDCjsgHaHa&pid=15.1",
  Grocery: "https://ts1.mm.bing.net/th?id=OIP.yETo2EW4OIZ0TG6Zq4A3SQHaHa&pid=15.1",
  Beauty: "https://ts1.mm.bing.net/th?id=OIP.Duikxki679_V2estyd_T3gHaHa&pid=15.1",
  Toys: "https://ts1.mm.bing.net/th?id=OIP.n0mmOE3e7wxp8zlBliOWKQHaHa&pid=15.1",
  Books: "https://ts1.mm.bing.net/th?id=OIP.tUWtnD5933CC3oLZb88LYAHaHa&pid=15.1",
  Sports: "https://ts1.mm.bing.net/th?id=OIP.BxE67_gxOZeTrRMudCfUkQHaHa&pid=15.1",
  Automotive: "https://ts1.mm.bing.net/th?id=OIP.tbA9H44533Fs-JapspWMRQHaHa&pid=15.1",
  Baby: "https://ts1.mm.bing.net/th?id=OIP.OOjMGOwwevQpH_L6BltOkwHaHa&pid=15.1",
  Travel: "https://ts1.mm.bing.net/th?id=OIP.osj1YaHFHZUuHEI5WeXbSgHaJ4&pid=15.1"
};

function hashProductSeed(str) {
  let h = 2166136261;
  const s = String(str || "fk");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

const SEED_REAL_PRODUCT_PHOTOS = {"prod-moto-g06-power":["syOrgP6LFiXoGOZFVZ9DCgHaJF","qBnTto_L8VJFLScllyAhfwHaPt","7JM5tMnyrVF6kxiz-GYGkQHaHa"],"prod-nothing-phone-4b":["Cmms7UK5YIyCJNHIIL3qFQAAAA","WzHlWy7p2qUm1tM1tOKRBQHaHa","qozbHT5LMhGXAQudKrDy9AHaHa"],"prod-samsung-s25-navy-snapdragon":["lYIPBSmQDVlB06jMCGBFHQHaHa","SutmXFiH2QMKjOpJloNa1QAAAA","PgBOQJpjbV20rBtaviywUQHaF7"],"prod-ai-nova-2-power":["f2uvoWdC9iYhWupkNe7EkQHaHa","BgIUqaZt7bZz5P33ai3aeAHaHa","nyTjgdK5s7xkRMMt0Nn1mQHaHQ"],"prod-iphone-18-pro-max":["y8lvSXi41shdceIkuIgb8AHaHa","wT0k0RT1XZVEqjqHth4fcwHaHa","4OHbO4LhjrGeQU3EicM1MwHaVZ"],"prod-iphone-18-blue":["vkRdlLVA1ZFRg--b4qhAqgHaHa","0hjHHhuM9gTh3YTne1buswHaIB","LR5hgwg3gg5oV5qkftVi7QHaHa"],"prod-iphone-18-pro":["c2p_QkBlFaAX96dwaBd2qgHaHa","qL-GRzUnS4xfNjT9r4AmLAHaI1","spavll997fnd5VbWEjlyNwHaHa"],"prod-iphone-16-teal":["IDPieXoZUv5Y6hD7OoZFfQHaHa","8M6ZTNno6FYxf6oSFLvbUAAAAA","7o1dO1Gu03MpyWN57R6rzAHaFD"],"prod-iphone-17-pro-max":["QQ_AhWpil9Da-IVorp_uegHaJM"],"prod-samsung-s25-ultra":["q2oJmNwNgrMJobw7D_67ywHaHd","3NBbH6nzWH4umW19dsBmKgHaD_","4b3kdhJn3J0jvl163y1opAHaE8"],"prod-ai-nova-2-pro":["WGjH5MaE5L6CqdNYFIZQdAAAAA","nyTjgdK5s7xkRMMt0Nn1mQHaHQ","xQjQAHWtkkvCXnwL3J9KYQHaHa"],"prod-moto-edge-60":["89nb6E-tBbzg7nlgY3jrkgAAAA","J6YNHTruWATLwDxoDUaz0wHaHU","-1JcAVwD1eJQyU0sTCYFBwHaLI"],"prod-oppo-reno16c-special":["runBdDNeOO2qA45RXUxWSwHaHa","CS28uAGb_ni-yORQLg6-hwHaHa","joLtY6MVHJFfUr1jewHqRwHaFj"],"prod-oppo-k14":["Rpa2ykus93SUhctLcV8JCgHaIf","Zywk11LMM49ZGPK9GZaWYgHaHa","jUMfi7KcbIqeDvvzz49yRwHaEk"],"prod-oppo-k14x":["r_zHkS7feC2KMmSd2r_8qwHaJN","62LHHGiAoF6lrYHnjbWbSwAAAA","Vfg2roz8ogH-NcK6OB5VjwHaHa"],"prod-oppo-find-x9s":["pljq3yzHrNfUYfCkf6YZVwHaHa","sOn0ATfzFfn012pVbOh8PAAAAA","DB91JPK5eZdw3ICc--32oQHaHW"],"prod-boat-rockerz-255-pro":["_o-qDpyrlLFwxt5rNwxG_AHaHa","UdQ9y5G7GpkNHVdp7amYYwHaHa","-R2ItjJHDu69IAfAv8-DiQHaHa"],"prod-realme-techlife-tv43":["srlnLVbyO16RptZDe5Z3wwAAAA","5_CEBucuTgbsMg0JKwBHqgHaEw","Xd3ujmCaMruwpKtdr4Po2gAAAA"],"prod-itel-a300c":["CZpNZzJ07dtbljohysMtaAHaHa","PSNZM39SR6B1av92U8QhaQHaHa","x3-Simkiop11rZCt4aZhrgHaHa"],"prod-caul-a22-pro":["yI9siMAdnByvMtJ_RSk9qAHaHb","n9jinTLgmud4iUAP6ItJiAHaEJ","h7U7P_vzB74vTjXmWYoc8gHaIu"],"prod-oppo-pad-mini":["2sqsbvla8VVdgImbOTUMtAHaHa","aKeOH_tzdq6drFNvBpGfxAAAAA","HXRNyeh7POzS-4sbMnnlyQHaFW"],"prod-oppo-pad-se":["HGTwRoIhy_yuDoZZJN45XAHaHa","JtowuuzY6C_2M-vME-fAdQHaHa","Do6I4ZFhwB8V8cvgGcv_hAHaHa"],"prod-oppo-pad-5":["m2CKh9BTLhcbFx36hGdoVwHaHa","fiKdWvD66gpOGWRDgVa8fAHaHa","8rf2p_Lo0uP4i0p2-_FXJgHaHa"],"prod-lenovo-tab-plus":["kYOf4PbIXcMggejKp-h1UwHaHa","xdPhnsp369agFU-VL_OIFwHaFj","NkjB-gZN8jhOIBhR9XAAkgHaHa"],"prod-aristocrat-trolley":["osj1YaHFHZUuHEI5WeXbSgHaJ4","l3YXdCp4mERtY18_y-h6bAAAAA","oygZJWytkvH2KJ37jq0powHaHa"],"prod-food-super-saver":["PkJ-HDZFhSwVwNtLpwHbpgHaHa","gK3yz7dHah41ifeODdrb9QHaHa","ru601Y8Y077OnR-BlxqjdQHaHa"],"prod-plant-stand-3tier":["ZE6Y08hSpoNT0ij8rjcDvQHaIA","486gESnr5s0lRqb1MtpjnQHaHa","WpFnu2nYY8WkYevXhH4qDgHaKD"],"prod-acer-aspire-laptop":["fQdhx_UZS8ohLJisos57MQHaHa","T31XAr2QLVkTnc-YwKnyPAHaFV","rfMEO2dRuJi-VsC-6mBfsAHaFA"],"prod-clubics-aeropods":["Zdn2-_eGyNKu4fc_rPtb8wHaHg","nRr7sBIhJaJNQOfeZ0-IsQAAAA","dn5gx7Gf9BjtvsbYOlf6xwHaHa"],"prod-tharss-tshirt":["hVlBUsz0aKqywILIyXv55wHaHa","Vf-cXcr41d2UR4mpG6cQfgAAAA","Ko8DZqxfP4IBXRRD35HAogHaHa"],"prod-ip15-blue":["vkeqpIegrRzkC_GYkdzoswHaFI","lPDgsTwinXf4jZ0PKEDkTAHaHj","_FD9fMN29y71guiZ1qTnzAHaHa"],"prod-iphone-17-air":["yj7QzULfyqVsNG6rulMYrQHaJE","7zBFEqwzXGVi0TgiZdZRoQHaJL","qcX1FuYo5uELasdpYajHXwAAAA"],"prod-s23":["we0h6XUm67ZKsK2nHuGk8gHaHa","u3EdJnbjmUg566wo1BKe6wHaHa","Us8rVQUJ8SYG7WYCoru1MgHaHj"],"prod-oneplus-12":["k6McGVPeQzNJ59RGEdg0iAHaIs","sXJf704N8-wGU4KZdSUN8QHaI_","oA44DfXrbTZqx-fcRD0AIwHaHa"],"prod-nothing-phone-2":["0CQOVSjAKwcvnwCMh_UW8wHaIw","-vv2YaML9sw61xwwaC4m_wHaHa","KRnI_OJcGLQv1rLYqZt6kAHaFj"],"prod-s25-fe-mint":["ZHZEKX5OXPL-Sk7B0lkFBgAAAA","FVBhFBq2S0dUDW9yPHw6KgHaE8","FJD5LeSi44qCKMxfA2MVbQHaJg"],"prod-oppo-reno16c":["ZPcf_WsbbFhszQxgGTcZEAHaGM","DXWXf8mLYPqCqKrSQ1cDFAHaJX","fOxqTuPAC8dh7bgSR9oGrQHaJU"],"prod-vivo-s2fe":["XeKlBVXoGAsMLT164p05sAHaQH","Uiy3jUcTVaAzxTzgJ86iRgHaHa","nuZycFn6VqPG_szJq0cIDgHaHa"],"prod-px9p":["PAKR0UmtjBjtsk3fGhtmzgHaHa","Ap50WXbqQnZiYJ0BCOCMUAHaHa","oPicDYeHH6cIOkfKUsRDMwHaJM"],"prod-moto-edge70":["P_MKL6ALUHck6_tr8DZQZwHaHa","e4v3spH35Lrn4oI6jBWBxwHaFh","km18JvaH6pbjE5bqObTWbwHaHa"],"prod-boat550":["HuvLEfz_XZXC_OH5vvocBAHaHa","xq0rw4U7AKEyLLZ3gh0smgHaGp","ZbC46Qg0xa6R61jYgWUVDQHaHa"],"prod-sonych520":["f5KkkAGN5Sjf10cIm9jaoQHaHa","huRdFV4ORfmFieQ1hnap8AHaHa","A9auj6TvxzJMpVaMWxm0lgHaHa"],"prod-macm3":["8Ihs-yZsbChSdffmyyLDgwHaGy","LhTA1vOMkLhKvueXsZzIzwHaEi","y1jwmY6oJ6xFij7nEGsqFQHaHa"],"prod-dell-xps13":["KyRQe5-T8YI9rGGSc7uI7wHaHa","d_Dtl_2lvRZzVp-CSziEugHaHa","wKkDduluvhy_SE91zKXh9gHaFj"],"prod-hp":["O-d8I5A6RqAcER11XEM9YQHaHa","Ta_EZPrupkNBT7cj2pBOZQHaFB","Cmg_XmBjyGKWtevZCeVWDwHaFZ"],"prod-asus-rog-zephyrus":["U_WoEuNJvY2k4Z2rfPp3vgHaHa","2aubx7A9_KwcztfgDbP1hAHaGW","CrrnHfhaOx3usveYJuknRAHaHa"],"prod-moto-tws-anc":["pqt1RGriakEJQjacWTaj7wHaHa","U3fWLtsAJNVpX32YGB44PAHaHa","uXGkgUngyw_rg6j_UVOMUQHaHa"],"prod-smart-band-gold":["XI-2GryBTfHV_EgT7gxQ2gHaI2","kDe1kBx4ffLbXsHHPPtY_AHaHa","nqLgr4SPti31cukbFzNnRQHaHh"],"prod-ps5-pro-2tb":["RbEcnKE6b4WsMBNSgQ2LhwHaGF","0QdalxaNZNAAuNVtXOe1qQHaHa","R57D021EYPLzfLj6CLx8TQHaE8"],"prod-canon-cam":["9Sxb3w5iK6Sl72cqWAEWLQHaHa","zAqzN-seyF8MH0o98ludKAHaFh","f2SQnBpeakxe_KEvt_EHSgHaHa"],"prod-tribit":["iJsPJYUDgQbbwjYZTXXf8QHaHa","B3fycGG8tdGxBXV-Z5qrxwHaHa","3X1g3_SY7ubDe3RqKIs2QQHaHa"],"prod-nike6":["ZhSNwUeicK4oX18XL81WywAAAA","3GQyB6PjjkQ67LUFODmaEwAAAA","LOn7ZS0QkYMoIf5jsbtkywHaHa"],"prod-wshoes":["Xp467IXXsQ0wrWPvGqvI4gHaHa","hIAacqJer2l5pk1YjUehCgHaFu","heHYq7UyWFIkPYmUskApAgHaHa"],"prod-shirt":["G7SuCVfRyg3Y0QdOGWJ18AHaJ4","QUbxZl7dkaqdoXlR1GZD9AHaLD","XyJmcfgH1QerxYzrW2wYYwHaJ3"],"prod-jeans":["25h9vof73D8_PRuAmrP5qQHaHa","qI01LgO3oaXBLsfsEy-2jAHaJ2","79aLI-8WEqFaHdqXlzRLJgHaJ2"],"prod-kurti":["6V9pHSCcs7YsKwUqH2f0nQHaJ4","Pv_jEWcMs3gxCns2r_xwNgHaJ4","NxCZOB-FKG8xYzmEQR-sgwHaJ4"],"prod-saree":["DjZpKOS-fP7z-a7Wwod9yQHaJ4","qepYdMbUHs5nb8AkQYNvRAHaJ4","Vk7_zPqSE3oGH-SilllOWgHaLN"],"prod-watch":["qpYqlGfAmZaOwGH0N6a75gHaKs","f4SBtPjhm9_uDkVIEwq-bwHaHa","fdSqjbV__QgjdBCTX90OUgHaHa"],"prod-lg-oled-c4-65":["FGE-5DBaTX0mHtEvTtcSawHaHa","8UlYnGNCNf_tN_EZSAO7hgHaHL","q4M_SH5FzO9x1i3d_aeangHaHa"],"prod-wp75":["nFSs8ZG9eYVvcGiWl3TmAAHaHa","DAhovWOr0GF_Nxv2IBsuCgHaHa","gn4Bpc2LkLq7thGwHQBrowHaHa"],"prod-samsung324":["j4vgCOThxrGuwqzlCRMivQHaF6","1pg5xeM3guEDQpcJu7_m1AHaIH","piCzN-_NYt837EUY8QVgsgHaHa"],"prod-chair":["LXyy5zVgTbUo_L0FeDCjsgHaHa","OqHb3xznIZgIRp3eRlWDGwHaHa","GUQ4laCtyzD7gqcRV7dZwwHaHa"],"prod-philipsaf":["GPPpvTva93HG1kfte77dswHaHa","W8okOUKee0o12suz3jznGgHaHa","USy61sraEDdEMlZcLHSDCQHaHa"],"prod-wakefit":["MhFhmQXt4S5AT_OCgwYepQHaIJ","SUDmT3EEidOmZvGEzuufrwHaHa","19wA_83QmqMZ9AQENqxAsQHaJ4"],"prod-serum-nic":["Duikxki679_V2estyd_T3gHaHa","hNEl27dAuws6YXJvjXTpqgHaLl","AehfUpuzpBCU3IYfaDyndgHaIw"],"prod-trimmer-phil":["pbkZ5qn2ArPTH6ir8W4zQwHaHa","HvkdA18vr4JIh25NGhw8UwHaHa","9x0ldK5dVTiye4216YyTIwHaHa"],"prod-groc-almond":["yETo2EW4OIZ0TG6Zq4A3SQHaHa","RrH63LQoA6U16rIFrD6jDQAAAA","FHAyinzs2lRVmKb7lKlphAHaEl"],"prod-groc-rice":["EEt-QZm0OvgWhSAuzgs3-QHaHa","9rqB53vgJEJIxDdJSWrHRQHaHa","Yn7ACkwyvqKFLktQ2i4ZrQHaHa"],"prod-luggage-at":["452fe5aW6ufiR9F1FYgJIQHaHa","YEFwFqp7y_oohc9e3eb9-QHaHa","YWtZBDCclOyZ8h4kXiMmdgHaHa"],"prod-book-habits":["tUWtnD5933CC3oLZb88LYAHaHa","dh38C-_yUyudwcBKEqamgwHaHa","rGsPcZjdPH0qumGm6VYNPwHaHa"]};

const BRAND_REAL_PHONE_PHOTOS = {"Apple":["kuWV3WHo3F3nv8oplJQLiQHaEH","YKcrWlFL0jZEcjFx7gxsGAHaDu","8G1O1Z1KMIalFMrf1bih0QAAAA","ZVp1i-HvYmta6PxtM6-augHaFW","ZF19q4stcI4v06fZGKSV3QHaJW","8tvA4WvlzDyo61IXQFDEQgHaDt","VQ8TIhG_1ER6ezG2Wl9awQAAAA","lHbqfkfVaLBf3OqthObqrwHaFj","w37kO9PDq4haspWHxVTUpgHaEc","Ef27RGok51XLBcDt2vwQJwHaB4","P38HF0V7YgjxEm9QRPreQgAAAA","DMZcC5_r2jAO-jwH-n91HgAAAA"],"Samsung":["AVHSY6Ii_0R39fqqeOBBZAHaFN","4ezMlOrrKdqTpyOHy12r4wAAAA","SRAM7m7YXqSbu1-AVb2gowHaG9","ZGiZ1LF8FYu-N334VqplFgHaEM","312oaGgZeTvumQ3M0yKd-QEsCo","9BFwUXEsru0Njr6c5ZqNdQAAAA","w9SbTEqqmTffTT6-2e6QGAAAAA","abWj54AuvGMSAauZ5RBAmwAAAA","ypr54MFixNb1WbsQtjoZNwHaE8","CNskGQUWl3fPELPpmqhTVQHaHa","rent3eJYdux2wSivjnKEsgHaJZ","Y9Lr2Wt5jyMWAtIhmC7JrgEsCo"],"Motorola":["mOtSdN1vCUy96gdrs8Zh5QHaHa","_CBp3j7NXY5sdjglXsQ-HAHaEJ","mnfRs8Id5Ip6Kp8NLjMx6gAAAA","Aac7htgGqg41drqsDiycJgAAAA","9bKbObi924BKAUI28nZJJQHaFj","Yb9LlqCwsoXsEO8I6LSSSgHaHa","gAvmliQmmfrkpm5lRDND3QHaHa","CUMsUW80SzlclNNMuwz-iAHaHa","pUaW1p0flZIFtlKgU7GTbAAAAA","dP8ZsSjB3_TNs_Ha_MgNygHaEL","rELToo6ikfVWTdSwgYmmDgHaJb","gT00_CYOeHD0ezL-QRAxbAAAAA"],"Nothing":["vEWlSNzwS40m7I6_mhyH-AHaEL","2lrs-KCsJThEeWF0ABjQtwAAAA","u3bAa_h5n78SPoHb8e6eFwHaHa","N4stsa5ykZo-UACDcpLXMwAAAA","YXTwYHb6IxoVBEAUd97hBgHaJC","PSfqrDIdvuv0MwX2T-ecYwAAAA","EgWUn32RpnR1hGfnTxLJAgHaJE","gSNjVbH4GuDiWAH9aqkQ1gHaJQ","O5PmVu8MmHdASnJs0KTOjAHaHa","ZAYiV5_woiVYGsVMEB6QZQHaJd","VS4_8jOaCHk-AQEy1CTAqAHaHa","9XO_bc7HH3ZjA_G1fitDigHaHa"],"OnePlus":["VBXCBsg2s-BnKjZkyDBQZwHaIm","zcPHi0mJ1W5kerWOolxopQAAAA","O6C0nwneTtvk73ec4LfQGAHaP0","n6vQa1Ez-GytGh7Ndb_KFwHaHa","twhP2xC20xOa1vxdEzCY6gAAAA","_D8eWXKgIxMhx1NOJXzWRwHaHa","NrLNe75-c00RQLtkqZDimAHaJk","FQ3wQRIsBWl9wh-vl_nsKwHaWx","2ycs1XXegwXLEfykMcL8ewAAAA","18YWpebgl6zxpCuLG0-3vgHaPz","DZXlLcpUJqhehfUv7a9dLwHaKb","f5wUTrrgYTGISiAm-sEwPwAAAA"],"Google Pixel":["nBux_xVMekhMYQuhp90JZAHaDx","9WQ1m4RTlU5efy_9FwxoxgHaHR","4bJ9AH8RrWaQbp1R6POmUgHaFM","ELfYSFAOZXkuZg1z4VsU7wHaHa","WJihOWmUmnODj2Eszm8i3gHaI_","UVDsi-zoA5XZoSvCrTCnPQAAAA","MNoKQy96E-YngoEbQ7W1ZAHaI-","Y_2Cm7gAoplac9_BL0DwrQAAAA","ogZpanapgfwU3aA6nYfUjAHaI-","FU0CgSto9uxDizC6XfQTNAHaI3","XHRYxAX5AlzsNYvq4a103wHaDt","pAovcgW-UeBp4HyVlKrgCgHaHU"],"Xiaomi":["Hdj-C24LsuYg1UjbXdVGTAHaHI","7ReVV3nGcBikjciDhmyhTAHaJb","RJlLh6tFCSSKKxpMGIl2FgHaHF","VW_Ya2hR1UB0juATpSby0AHaHB","D80upW_E7F8lfiiCKejuEAAAAA","EEwB9swE7Md9OFVkynAoawHaHa","Mj-6dq9LeU9ECK8btmYi-AAAAA","-qbxPbD2MGk1Buab_ABcGAHaEF","5tvhlGDixjTiTlWbt6_sjwHaE8","ta0qsE_lb_zR1XBrb3eJHQHaJF","bKPTfV6H9dGSzZVzVlZqNgHaHa","Db_-dJ6D1JQ3ssDidlrhLwHaED"],"Realme":["FnXm_3CSFa0VDNY4sTWRBwHaHa","3YG3639C52nkqATjOUikOgHaHa","vkEUzXXJ7YWw5zDK8DvMPAHaHa","CB_-LmLb-txTcx7IbOLIyQHaHa","pbFQ3IuxOZDXGihRSGE7EAHaHa","r8PXhjmQK_TLcsjutzzxrgHaHa","ew7TSZ61dmy1BV_J7IRUDgHaHa","zQ6aBWUD90wm1hepH6XbEAHaHa","Yq5wcR0whWpNIJmY2NdjYAHaHa","yot2Zr_Xf3kXPL2q3hJdiQHaHa","-UXqebVNrQtgWEYvU1m3RgHaCR","5vrARveOex9Hn766LCZyzwHaHa"],"Vivo":["9S6H0w0mzM3pwWkxjV2L_gHaKT","O7uJ1eYWwtw3H7P5YIhwegHaKT","NGsOWOH_0IBtberYbB2pRwAAAA","MqBEokw3ozXE-wNrViI0zgAAAA","EJlqLfCizION_ANZrV15EwHaHa","LrlBmz-9c5oh3ZI5NxXjIgHaHM","Jo-Gu12HfRfA1EixgG9LegAAAA","nyKLsF4Dc52LXnI7AUJGOAHaHJ","vdiXSnXQEE8OScqK7iUzzwHaHa","tQqNCLSW8BJiUnSXYPCCeAAAAA","g0SfWzb_XnARRTk1zRJtzAHaHa","nWubAHhayiOf0LJ9w4a0nAHaCT"],"OPPO":["eqButvfqLksblkRvvTpgDgHaHa","kqSgohRwAkh2mlJRhk8iYAHaJX","JEOpZszeNsYrE-pIYFktUAAAAA","NRsVc6-nggktvqw0DsU3PAHaJW","mxHrF9YNMl4Av3ziB2H04wHaN3","wzqlGGh64EkFeGw8NFm_LgAAAA","1Aa3qmzckdTXL-j7Ok5x4wHaD-","eDCBHE32IcaAB9B3QvXfPwHaIe","o7q2YS6pmYFxyBk8tXyrQgHaEL","MOXyh-ahOHVjmnJ0vVcifwAAAA","V4lm4iwmSJJPdwcVghyk9AHaHa","CazQWWQJEwWegXUJw80OfwHaHa"],"POCO":["5bKquu6Koko2nMYvkan_zAHaJx","UMVYzxcM65g-avvefSy4twAAAA","9OjuIl_9tyhvYcNGAdBUtAHaHa","hXpYUNxtoFQllZuzuV2CpwHaIg","kPYyv3Utl_OsJvkRtdSs8AHaHa","UiYsyy1WrYx0ULrIE6hTKQHaEL","iNWPlpPpAfbvVjjzRaAgrQHaFj","gnNaxCrqede2F0ysVd9pIQHaLd","j5LX0geOcNYe2WUeQpYxswHaJE","AYRidD7L116kKLpWVzUmcwAAAA","QnpAHCGEqGg-zOii1M0WmQHaHa","p9NCw5fG9ZEyaTpgCcPz0wAAAA"],"iQOO":["r1BbYW8nIlZ-cjeayxRfnwHaHa","LbbDhgSH4CAIH97N7xSs0AAAAA","FnsFr6XRkydQmmdmm-UFKAHaKX","kgsgI6414cBNPJc-9qWoDwHaDz","_54Hn3fwQPKhXS4KYMY6wgHaHa","fdRujZC2BVALcI-Fjcy6nQHaKR","8JUlw7vPoNwx4OlTLPvMhwHaE8","uaTW_RbO3VUgZ3m2Ma8PeQHaHa","Dgsv_MZtsxwywPhYfDz5xAHaQE","PM_qMXLzJPbkEQLzN96LWAHaQE","93zJkdQrNVvRVIyaRLE9vgHaQA","uozQKZvVK-G1zDUjhsiPAAAAAA"]};

const SUBCATEGORY_REAL_PRODUCT_PHOTOS = {"Smartphones":["eXHvdn5hdZ_-4slTeTgEhAHaHa","wbquZNvosriLx1QLfnHXQgHaQm","YgMdB1OTpldRP7-LBqz-uAHaHa","5CDTP-3AECuNeNnDaM2xQgHaFi","ApVbtDVjB5NVJV-W4znxuAHaJQ","nzS8RJGnwnH53sTu21ChPwHaHa","464PaM3E7MpWeRvOFxmi5wHaDt","r4ug8vl5ah9WHpG_Iqmk-gHaHa","sWTPhSu6nP1lf_7_WVROJAHaFj","OllA0mai_ng8Olu69ynirgHaJN"],"5G Mobiles":["mYYV3AeYVDAImjj7JLe0RAHaFj","g0LMYAOFXJEnpvVnnv1tzwAAAA","hHbM-X8iMDLQktChTEH-hQHaJm","pZQpex4Zrei492h8f25kGwAAAA","GXn3nnAD9oQMEkLy_TRknAAAAA","lGbxD6MtwYD2u7VSFv0LsAAAAA","8cMvTKn_-xedFlaj01nYLQAAAA","6odyTbXiqNQZgUx8YAty1gAAAA","eJW5T1fb6D9Xdtj_e1LBGgHaJ3","DwgOabMC7kClbEdPhYyzfAHaHa"],"Gaming Phones":["wQ4DefbZcSUVWHOgpvV-7wHaEU","mWFLwbEospMax4mt3niWfQHaGl","y6Pckxl0sNlun0L5d7L5mgHaDf","ju-dLgnjPUmWdUzWa92V1wHaE6","K0B0DNuPOPWBPtsT0jqDJgHaJ3","Evm2ZzGSwjLvyiAYcJUg8AHaHp","D6-gelPy-c_inltTX9rO5AHaHa","Vqol-gDZv3sARgRthh7vYQHaEJ","bGRR5QFXonQLR30-ojEbPgHaEL","YOEARjVM4Tui1SE5W5V-DwAAAA"],"Foldable Phones":["wyBBbwvS7O3eh8OXUZBeYwHaE0","sqrNaxseGzTF4-9FCT2jhgHaFP","qN2C19ywnx7qDHb0ij7E-QHaEo","JvBpcG7iBFccXmFPFLlSUgHaE8","7Msafccc2_Hrk8436T_5cgHaHa","7VBSEQ1CmApC_Pbvp-6icAHaFj","7pTVzuTJoLPevX1Aj_mpxwHaEl","Mc86JWoMF3n5DPwRN_MrgAHaHa","DSPc4A7XW9ujOFLDkGsFsAHaHa","KTmfpUXd6_ar5D4eVN2HcQHaEG"],"Tablets":["mBnbESx4IubA0Ah5_cuf6wEJEs","CFfkVZ2N8wh_w6YMHgCFDgAAAA","ZnWTcv84JVtEbx5V341JigHaIY","rwQV0xRxzBQ1blj3FO3WYwHaHa","zmWvf0nA_34Y5vf83nbQ2AHaEJ","TZSskb_zbC8bgk5JuyBaMgAAAA","9EfxJwrY1y4p2nMxHSgfQQHaHa","fp6hyU9eVN1pqV6s6UeB7QHaJJ","eMXJ3radY-qI_yWb_bNtCgHaGD","AXJs8EcLKccEkQ3JlEbRsgHaHZ"],"Feature Phones":["yIMuEgdDAigUcJyVDw2vtQHaHa","Xg2667RtpBmfED7st_M1OwHaKl","i9n8IGxb1u9y9lkk0yLikgHaHa","k6Hs1pr0wZEkHe8axZO2hgHaLm","CpaXF8SJbwivo9M24PZ8XQHaHa","WqXQh9W5rhyyv8fAU7RU7AHaHa","jOsEj_950uSJ6x2R_DjzzwHaKl","Mq5181fW-nb0om1I7WNCDwHaH7","k06tYNPRhOXB2vemrjkP2QHaHa","4VOhAGKMx-sXAmnrGFq0dAHaHa"],"Fast Chargers":["aSWkhA7-kIsIu__c112gigHaHa","nhBOfF0THFXJCWLIvF2jyAHaHa","F-cFAUpE2yzLKiKuBG7CZgHaHa","QTaTjgk_4rhTS-elROyQPAHaHa","VhoaIzb7A3lyKCLysdNEqQAAAA","IJOkQOdvHgEGRFDMeT1S5QHaHa","mMeYXYblgrC5qZ2MdYo4JgHaHa","TAXC8GUoQU_n4gBbx4owYgHaHa","DaDAbCeROnU4zkbBmG_6nQHaHa","J5JxOwCc6JgRsyMyKOshZQHaHa"],"Power Banks":["WeSSGmtORpkNs2foeRpdoAAAAA","BS9WGiebMfQp_zces0cIiwHaHb","df38MKmbunR8XgwI9KW7cwAAAA","EEC1mX0WpXwcsqCDoqvHkwHaHa","310EM9FFmL0Nir_ojgfvVQHaHa","qQlv16p2x5cQ0_9C7RUWwwHaId","_RtQ338Jr8P1DVPMlTq6CgHaJ4","w73zN_w2LZeZYdqHGR9TJQHaHa","pIzaO-gjWQG02p77Yl0jAAHaHa","j8N4-ut3-v4vU4M1-eiCZgHaNJ"],"Phone Cases":["qz1VkOU4yaO512RHBJCezwHaHa","E2Pm8ManHRZPhUDFuUqXpAHaHa","ggwaOU0FIVE1rdTEI3l9XAHaHa","rzlDnr7ld6eSPJlPUCntqAHaHa","QvNN-WjP3dfSFtigm2Kt0QHaHa","Hg7h_wEIdXDWGCnIOVJztQHaHa","1XLyqn7DwVWzWhn1TdyygQHaEl","eGGm_03uNLiF05dtnNPOvgHaHa","UZ0Q_22bxxRm_PyRX5EHmgHaHa","-MxfwkY8Q-dHmkrzyZabogHaHa"],"TWS Earbuds":["etFjXmBJlx6qTGOmNOyX7gAAAA","qIP6ftVlefCMwGC2Qbcv6AAAAA","Qt7e9N9dmYcSVN05fQMrtwHaGl","C0NugZDg49dkSx9xfnCXoQHaKe","UNm-zHcMJKF4AcaihFqPhwAAAA","C3TqY3RpPnOT3N3zoWMiwwHaHa","812IBzSS_POiJqtqyUt5NQHaHa","hEECU40Pi3LZVlgrS78i5QHaH7","4PzDDwOg2rWELI1nW5dmFgAAAA","mtUWEcjU7bMtfeaQIY90JwHaGp"],"Laptops":["tgg1lU7w8CUGSC9B0GUk1wHaHa","lMTdkFHvydyn6pFsUxVYCwHaHa","fnouXN5_mgbh0RVQMF0sQAHaFx","UocYlSqoP9CLyO6Z226OJgHaFw","ToU4H3iV_IzEx73Ej0eGCAHaGR","Q490FBC5ioYQgsZwZ8iFVQHaGL","GFN7Z1gvTKhcAUDjI_Kx_QHaEz","KB1vEju08AqFi663nrsuzgHaHa","tmfeLq5e_1rPRvGQJkpHuQAAAA","gXop-dnm5_RmrPyX4eFv6AHaHg"],"Gaming Laptops":["ZYWrTaSIFB9b1ZRBHCIZNQHaHa","ad2iTjblkC6uUG1ZuFrDkAHaHa","tSBqxT6ytdmNrJyusSmZXAHaHa","cW4imzHwNhAVuxKSAeKNmAHaFj","RaW8Tlyf2mDHm5aGe_WIYgAAAA","srPNFgjC-GwPqtwe8bVcvwHaFk","4FMRIWVsphAuGXfdF4dsCgHaFj","4iKKAfYnkbM_27gjxOFN5wHaHa","1NlPFetLS7X701EWoJ2M4wHaHa","CYw-V1nu3gv3QN7TvVM6UQHaFj"],"Smartwatches":["gaOLDv7bOjZqTJ6DGTb29QHaHa","uHrM7VQCzhbnqUbr7TW9lAHaIc","Wr8-SbQkYw_h4kVEa4XYLAHaId","P8d42Tyj8bmLDJhcDPHrEgHaIx","e-rFMiefd6QEfyvCBmtaPAHaHa","uBqR2gBNX3Cf77KrPclGIAAAAA","RtOZi9dFS7Mvln3wYRUtnQHaIM","9dmrZKqS1yoPQVnlYGq6AgHaHa","eMXXO1T0MgHLvb1G-hth0gAAAA","f4PotsL5UUJLLa9R2NiACgAAAA"],"Earbuds":["yT1Qd5YixCyWKV-O-uKAMQHaH7","4hE6rpESSJAxDpEwKSVgGQHaHa","vLKKwi3cCtuailk_wNXMngHaHa","8bhwWvJAxWl5B3Glvcr3rwHaGm","SVhpvkWtRhIKN3RguqeTWgHaHZ","pMpjcbXUJ3RSwVNg6liMbQHaHa","6z_8QTuDhvQJ7emmApQd9AHaGb","2zXq0taWaHx4oGLkqVRQYQHaHa","joVzxQDleuXxocqTovLZcwHaHa","B5_pc89JrwB-xxizZEAwXwHaGn"],"Headphones":["NUS875riQWf3_oFurC-hjQHaKc","5NpojWb8qEEqqiBzih0oQwHaFI","Zeg9aBPPAaHIEh8474-4FgHaHW","wS2jXL1VXvnBOdpuP4pTRgHaHa","_UL47XEXJrc36w0OC32sGAHaHa","c6B8JeWuvCgQ68l4Ps29DAHaIo","3-vRJiJvHNvgFzMqvFYLZQHaFj","eIxJChLoN26oUop8RjwLmwHaHa","3R79Gpva2-zf2YQmuuy1PgHaEH","LziJlNfU8jjUol0sBcdTRwHaEL"],"Bluetooth Speakers":["ChtoHdXjBkpY5UFVWVxc7QHaEc","5U5hLirRLrK2uWYu19rG5gHaHa","0-ONNnxJRaCvTHhNPZFgQwHaID","BBoUQ6SvLfFEiKyKSVqrCgHaEo","Tmfl2LlK2kxUD9AjbDUTywHaEk","UfDvuQd3B0txjZsM3ZyllgHaHa","lrhCIggWaN_6IdOp3XR2TgHaHa","p2A5B0P32pdl1QzZ-yBJLgHaDr","6AnAriDjd8IVsTKL2kyGHQHaHa","rhQFhqVLNOOr3l7lJqFSwAHaHa"],"Cameras":["884mHMhoGTPJUK7gmzTV6QHaHa","0k0MUChJTFg1WetE2esOxgHaHa","vRdXTSKr4OY1GlvjfWO1UAHaHa","iUHcKZL629vzF_cMZ4bv9wHaHa","emvwacNzSCCiUelLVoeMSQHaHa","STP95to3BmCM7i_bmZ74TgHaHa","VJ6M6y1hGXQval7Ofg8_RwHaHa","vYlfHQVXI5R3eqkOXmvCVAHaHa","HOnlVoAgkpVptYHiHnDMTQHaHa","5vJO8jm4pnvBDQ8RgiNk9QHaHa"],"Monitors":["xi7TmdzKhvHJrQfn91U1AgHaHa","7bMtxCSupsYDIjR9z_VBtAHaHB","w-yQrqU2Znp26E9MPt52PgHaE6","chqybRgZXzGmDuWuK-VpRAHaE6","O-mLCHrhXfnU9o7495UduwHaFx","ygO-Rs10dIDvHS7mEeqw6wHaE6","oD-3vQ8ih_yeRZXW4la5pwHaHa","8e63d8qUBIVHuXP_pL0JjwHaHa","zGBMDpS-pCBvL47rY1_0AQHaE6","1mHlTBYs2DWWr9J7xhg-AQHaGb"],"Keyboards":["L_BVC9I5kPVvqATAcMTyDgHaHa","3OQnnQwF6QZJBlcota34VQHaFn","aeK6vBAON3KfuOXlv5bt5wHaDy","DpW_L7mc7NnVLWA8KNVfbgHaHa","kivE7razcSy25CNyuQw4DgHaHa","cAVilOIWy8SsWj9o_S_hFwHaFj","JUQAC6HxuQ0Als7w6iGEywHaEG","eVNuGsER6I5r172mbxmF4QHaHa","OQ8MT-nYNPc38tvArmiV-gHaEf","VttjuBGvhz0s1wShYHCt6gHaHa"],"Storage & Drives":["4Z3WvajQGgSYt6A_ZJTMdQHaF7","iZorcE381o4LurwSyFuGMAHaF7","-_2AJ2S9ueTBELQzj3KLuwHaPB","sY96IPLMqbsyYQWLaU8IUgHaRC","3GQoqsxJS6MSIlDdNPUcCwHaF8","6tkMpiyRzyhwbKpnX56jGQHaHa","Aq1Ixs-4xL6tzyeDAsS5NgHaE8","ElT9nOHaIm8yBetLRKvJlQHaHa","u3D6xvoe_xb2oFSicAGuEwHaHa","uLXIJwWJeglw5gklbT49bwHaHa"],"Men's T-Shirts":["ZSjydEuz-J4b8rADvQBMjgHaQH","m1wPFQD3uozTKLfZWAJ61AHaHa","ICK1uHvX4wemyjmo13ha8AHaIq","my9K2_a-JiJP8Dc9WWnoSAHaJ7","hC2ImkkJtDi7Fsz9nFU5lQHaHa","sc-5MOpUNWgX0Xpibo2l8wHaIo","ahZgH6IPp1iCyb94cM7OZwHaIv","HjBbWDnZmtbJ-W6AzNYObAHaHa","j8dCKWgozP1dCx0rpJ266gHaMW","PJmuFpgqsijf-D3X_93uOAHaHa"],"Shirts":["9BM3lkJvYVY_eL6WGD3H7AHaHa","m-LvwWRgs7282gHOOfvKmQHaKp","yhVS7qSC7lf9gu8azbE0twHaJ4","mzh0YczROgpYRMeNbEDLBwHaKp","seRhJK6QQo4CdD5zA0xqnAHaJ4","9NQgHfTkvXvcVCw5RG5_ggHaKp","pWYKa7iD1TBxZiKHlq4tJQHaKp","fyiJIDXTpfVqxLQq_Rl1zQHaJ4","YKgeIeBD0Z_SIKC-IF9KdAHaKp","jOvDorIN35-3qaiQqJ7KngHaKp"],"Jeans":["llX7Yo_Z5Ga2yQ-K15DrswHaJQ","Oe4awsot_DAzGjblhutw8gHaJ2","iEqXe-lBSWGZ0oTXhJsY9gHaJy","0xHK09gDh3evRRmMGwBjvgHaJ2","3lFqlXNzBHByH7a0Q6I-MAHaHa","347zqS0bs0tFZMkc2mKAAwHaJ4","WDiGtkzn0uSZAcElN28I7gHaJ4","J9WfnwvO6XX-HPIpBQ15ZQAAAA","z10_u8Ez5Y3Mwhq1Cqhm6QHaJ2","Dp35oZOJGsi1qGC6n__mAQHaHa"],"Trousers":["cgncAt6dTzH5oiOtpVUSnAHaJ4","c0-f0slziZSCSDZFF-su9AHaJ4","4-DbJVC9ISu5BIWq-60p5wHaJ4","FnxZ_qURq1BCdGIbjp1t_gHaJ4","7P3mHczHH8ErtGhdpzDRWQHaJ4","irad7EPv-JxlJcVLhbn3aAHaJR","ZgRuzsQ7e27o5HR2O0W6GwHaHa","DA3aHHscemGWuzFsFlUVIwHaJ4","o1yg8wIibdPDuNRaVuDwyAHaJ4","vZ-92iDyavfuH9YRk54rkAHaJ4"],"Kurtas":["udeKNe4gkVkHviJq6lpnSwHaHn","ol_28GdPRJXTcHFSolFptwAAAA","m5FTKL9NfIlma8LRb6gJvQHaJ4","c9o6KhZ-eS-5TVWRmOal4wHaLH","Qj1rPo5VRlQcZT4SQujklgHaHn","0mZKpQEoCkxyTHHm2FeAewHaHn","vatdkJEAhhJQfFleJi-HNwHaKQ","FxlgFiAHkj5yqW0pkHj98gAAAA","LlpTvC1fssAPcvFaFtvrQgHaJ4","_onA6xKZ6JY4StCYviFOMQHaJ4"],"Women's Sarees":["IfDgXXkIVR-xB4Fj9t8EdwAAAA","LTV1Jo6TbKMLM490Sh-f8wAAAA","6mSPMbgj3lI1hzDIIwYJHQAAAA","cFsl-BBgFI7OgjZyvU7CpwAAAA","iCSvTWOHtF7_X9zAt3HK9gHaJH","Z74pLxh6MOLyWNgG3ct0-wAAAA","UaoXzghfZjlZ-2EDAOIqqgAAAA","0EsjxSL7XshTQxF7oOx5fwAAAA","Ar5_rqmEtLwUgeuztps1nQAAAA","lE_UAxUp0F6Wddfmo2xh-wAAAA"],"Kurtis":["21fxYVPRu4b2sTlBTtsnXQHaLH","cs1CmMKC5YlDJOyd78P14gHaJ4","8X_nf3Xv1O9_C2kMc5qLDAHaJ4","fB8X7YoYauu1aduo3l2zrQHaJ4","Fg87hPJmW7OaTi0WDr1xFAHaLH","JP1RA6YUjG7t-ShFJDYwqwHaJ4","SLNwOL2ZpawRMPpGiZmPsgHaKA","FaXGWUjXeH67-AvRSE4WcQHaJ4","F23vW6oMpkjBwPhMnOHHNQHaJ4","kfnDliDvYU8M5rc7p1GkQwHaJ4"],"Dresses":["FR6VFb8O5Jw9cElAsaQh7gAAAA","3OP4QzNsNID8vZL23RrQrwAAAA","Pml7TrB6TwvoWY-tFDPOqwAAAA","aVlx0RtfiLYaTlOCNJZiRQAAAA","gviaziGjJUVpeSnT8xSGYQAAAA","dgH98vK8dvW1LljeIHDs1wAAAA","pr2EFrqzph_btQLhRE-CjwAAAA","3nc6OIg24Cx64Eo_cDaKZAAAAA","L2tjNNijASQS4x6HKo5RkwAAAA","FtXkaCWwxrTZj--P1tHcZAAAAA"],"Footwear":["6jGBtSjzLwcqdsMnPNo4lwHaHa","vA6wdL4BkW2Mm7W7A_2BRQHaJ4","1DMUK9X3qvtuEz6B2u283gHaJ4","y_SfNkERv3CNpASgARFBhAHaJ4","HHxEWSqs78wkcnjjCZ8TyAHaJ4","Rb5XSXnMor1m5E1FdwkEGgHaJ4","0yVgumQEqWnqQLIu-fSGvwHaJ4","_l6E8YKnMF1_bhr6BFqOCgHaJ4","zCUNBV6PJ5y62JUfYmGmeQHaJ4","bseK_YhSFzQL28hruog9twHaHa"],"Watches & Accessories":["XzN_0KbLxd2BtwZAsiBNWAHaMc","jZu4206xn3UtRDVX_l9dAAHaHa","1SERWIJ5NslASO7-MnkuFwHaHa","VB7zAap3pjazNbSk-8ahAgHaL4","24BX0pdfgZoZfus2AwbTBQHaMJ","md9AJZUSqfCa9sOsMei_ggHaKh","YuPAuYhylXKNWG4sB6f5wAHaHa","2bDxk4yVuIU8MQppxCAEwgHaHa","F-5TCFDXdIIRjKPsS8LgoQHaMu","cY2XDh5tjsCRZT66JFttiwHaHa"],"Building Sets":["n0mmOE3e7wxp8zlBliOWKQHaHa","UBhl73dQ7jcqOtzWNLr2LgHaHa","HysgPADLZ7kP5tjXA3r_BgHaHa","N0jIGUmOltMuUvTUy1BZQwHaEh","pLIrd7b2FvHRKwbox6cjnAHaHM","iLojl0JOocwtmuuRwHeG5gHaHa","kXujYDj_RKaPotYTxANofAHaJ4","PJTX3RqhnU2N9xNPFSGlfAHaHZ","Dy8mDAzzRlXBk2C1hBvsFwHaHa","PrVnMcUYcu8HP2Gvk8Ti5wHaHa"],"RC Cars & Vehicles":["tbA9H44533Fs-JapspWMRQHaHa","eOUEqbdGM0RITuO8qajTVAHaHF","Y3tL8tyJf2ERc5nmPgRjsQHaHO","zT5JBKVjY4gPj0MwsA1TFQHaHa","SNF5LsWl3yGEY93VLeYzMAHaHa","LI7omsGE2v5F_8DNpamKuAHaHa","_2MIY7Q7nyxhMRoJn3134QHaHa","c_5pZL_PoPhJzggdFUJjswHaHa","j6WqkncGYBqfjNEwOeUhngHaHa","oPfSJAhhFVYrOETyKLGndQHaG-"],"Action Figures":["rmWsWQ73JNSJdw7WLNoDBAHaHa","cQ9V2ApTVBrcM2Cb-CjQjwHaHa","OftSrfVla2GQ1bv_KsrlqwHaHa","D737hjWwSwAp_PcK7GUhPgHaIm","-I1KdYipSIGE-9wv8SY5mAHaHa","NEavsN5PvGNv4Gmg3xIPuwHaHa","ej0MdeqQn5xq6eZ05KyTLwHaHa","EJzul1M-nCUWtBS9YNI1pAHaHa","dZ2Q8y_o3EuybsyWc1HSAgHaHp","HnA-guogQm3sj30JE-QVBwHaHa"],"Dolls & Playsets":["FPpM-w4dgQ-HXPqSc9fsMwHaHa","qpTHkn4oqfmqXspC6eLClQHaHa","27MjYDW3lkKY_QZWa4nHowHaHa","chx9T12veOGr23RGKS4e8AHaHa","IHz_506mbzN1jxa064vC9wAAAA","laeIBkqb9dIpi9pWBO55qgHaHa","qE5wGPKQEiWOKgdQChHRkQAAAA","34k22bRlkdGzo0utzi5arQHaHa","KqXZpdxgZ-8aZHtppemWOAHaGS","8y525DMecBkLTjAOnB03AAHaHa"],"Board Games":["6tHJBVN_NE2MSPet-YyEQwHaJK","A2aN7radisrxxv4bgxwergHaFH","8tu6vUhF50dtc3qu67pGpQHaHa","6Hb8KQwmAAVnbfEx0ROciwHaHl","1SLILInS9UYAQtWeizC7ewHaHa","cmjm8e0-p7PA2J9upQZ1LQHaHa","IUtI4qIxRUUIgwhy5zvfXQHaHa","b1Gg4DWfE_1uy5UvHotUGAHaHa","3eOf3eUSBHGKc2dSdSkAeAHaIU","Y6xRdjP5_HA7kzLRpIM-WwHaHa"],"STEM Educational Kits":["dKMnOY87zgLh1dMtrTm09gHaHa","RHwz9qluUpzcLB4DbaDKKQHaHa","-4T9XGzvIhp-0u5Ub58XZAHaFj","chVjuTKjR9tVt88qOYi0WwHaJx","DmD4izfwet7BYqz3JKAqfQHaHa","2uf_s5pKdO55NJnewCiSQgHaHa","nMgPM7DkYd35gydO_tkngAHaHa","wVkNiWQgKMWg6uFICAK1GwHaJw","VRgJIQT3rkSxKaSDVWbzdAHaHa","1GtzIeC4kclCEhpXg39DfgHaHa"],"Plush Soft Toys":["OOjMGOwwevQpH_L6BltOkwHaHa","pI2zJDBdk9ljlZWwduoBdgHaJS","MIOw7Gv8_Pst8GWj6Wi4lwAAAA","AfIW5sgfoSPtJ9myKqkjlQHaIf","JEExkH0IHekoFLFXrFyP6gHaJD","9MD8-FkbkY481EbXXiQ7ZgAAAA","Qx8c3ESKP85yRp1E7r8E_AHaIt","dNErNeIM8CvvHJ_BqAyHywAAAA","MDF6XL0WqRldxy6UBigJkQAAAA","Y7XR7r3pOHYFgIOvcHuRGAHaIx"],"Electric Ride-Ons":["Z2kwysMsTamSJZdNB_C8twHaHa","9LEvKVvD53Jd1nbYRt6V5QHaHa","jF3wwkk-xj9cuJ-D8fbtwgHaHa","8Z2RO5EFa1gNas_rdSQLVwHaHa","j9nkEb74VJsN1_VUwFkvIgHaHa","0gkgMencraqd5JnVb024VAHaHa","ABXFFsVAR_kSQ1dJljb_2gHaHa","XOHPlIWk5Znrmb1MkGtvvAHaHZ","WyMf8uR-xeucc3egIyLcvQHaHa","j3HYC8htNiBxnWS-mVTZsAHaHa"],"Outdoor Play":["dTB9iKt6ZOcuMYwWQ0zTBwHaHa","0j_bv0_vbb_6GB8T6RHXpwHaHa","1RLlNBkyRxhFAsM5e9GXqAHaHa","NCtqSBDan_OglW-OfbqY5wHaHa","ytpaWLrQKputYJRZM-387wHaHa","ODQLlnOLdzGPFIY5axuyAwHaHa","DNkvzSw4y7UqZygq6WQaPgHaHa","dOwdC88Mr6eMAegKjEpZ4wHaIP","igO1TSvmZs2GOMnCH3w97QHaHa","M3K65u2D08vVsTrtjvsNtgHaHa"],"Puzzles":["8hPJXW7W3YChPIxf37LxmAHaHa","fuWcRN4aVoJmhyPSc4GVdAHaHa","-KK75xHTVa0i_JvlobNcFwHaHa","s86Arp-HUQajoqYJO93D_gHaHa","N6XFhAS1eXFs1LoK3qDnFwHaHa","uE81AHv6adhQpc3ojKqTWAHaHa","r773od2U6cSbGPUiLiig-AHaHa","l2NdCH6ZzTKjVxWdYpk7qQHaHa","7md5wUhNy-mTnEuylvLv9gHaHa","7W5KLPafuLDnUcXsG-jC1QHaHO"],"Cookware & Pots":["cZrxIofcw-cnb21lFPZg6QAAAA","3nWxZWzB8zzJ9uayXpu2PQHaJ4","lLE5oflUa1DdJg6_apZ5awHaHa","qy1HXd3YM1j3-f90L5I91AHaFf","4PNbRH0k-8vjris_7TEmJwHaFr","Dd0sYoSdGFJcnqXNp0Mm7gHaHa","hxtkEg5KMeUWrhV4iNhcwAHaFp","KygIwoaWBNXRNzCC2SUkSAHaE7","R6lJjb22DPQUrVc70H5qmQHaHa","ja5T0JbS_MPuVUQzog5qPgAAAA"],"Air Fryers & Blenders":["QQM_25EHSemppdq1Gi8ZmAHaHa","evEUjjRPBQJ2Wm1IHJTsYQHaGw","81iyYFrX9DQh68GD_Ofn1gHaHa","7qr7qwHAEmltScYpIrRRzQHaHa","UunKuxdBsqCnLRqLGvAdXQHaI7","yQqCEVVQKPY7oywzFhuF9gHaHa","m_libJplAtO4__3l0I9QkwHaHa","ie4qBn5aHAwpfv6jhdOxhwHaHa","Z_Cgqa9KOfQ62fF8Q0E_PQHaHa","_SxsKKgRXvjZIWcmqHSEIwHaHa"],"Water Purifiers":["sbZPF8NkwV3ceOKe3l1rbAAAAA","dendlExI8OftXVHsHrzZSgHaHa","zVhFYquAxGPFmh9bnU5iFwHaHa","nHlf1k-n1rkT-HAw6O9wAAHaJ4","OFMw4kFAGkgx3eO6TF79QQHaJv","bDF9k_srGpFPAKB9JMaPkwHaJl","g7LPSgGiMaGyHyZ7JURt0wHaHa","krIaqYA7xbxataJKvAlQlAHaHa","at5QAS2wKHNuOp-tWmFT7wHaJQ","CBXYBSW3W4u9bPBzUCteWAHaJQ"],"Bedding & Linen":["SPx4vBeq_-y_JL0imzhZ8gHaHa","Vf-rNDs6rWRFiLczE_PCcAHaHa","0Ns406PTp0--fMwM9W5iCgAAAA","_YsliWqgO2rB3O8UoHxorgHaHa","8pzFslPp28srtQEhnPivzAHaNK","bso3YMbBgwMzhbTF7hoB8wHaFI","v3pwHUVdm6XAeQGngugAAAHaHa","IrpexGjt3ObZaRR29QXhUgHaIJ","Xxt7XXyFXi16RFOQP6ukwQHaHa","LGvHuZMNf-GKJtMJiQLujQHaHa"],"Curtains & Drapes":["2IkM8dSf8GfRW72Es53MxwHaHa","t9qVWfcoX4vsItPNM-yc3wHaHa","osVUa1_ziLpwFMlrAUA-1AHaHa","0tgQao65r8EnJS0ADQqk0QAAAA","xdS0Scbj8SR1w0R4ziMkmwHaHa","iVtz8myMG-OtlXGjzBerKAHaHa","cNTcvkz1BqJriqJn-a_YagHaHa","Xzqi0hS5jCrN6IovIRx1rQHaHa","iGZaK0rHSoj0fFXlIo3V2AHaHa","IobABIo1onNd0u2HLOrZ7gHaHa"],"Ergonomic Chairs":["yueBFTndvvUReCAHUux71AHaHa","HZL8Gv6rrorF1i_5HzKeCAHaHa","ClNPIi8cm_y87egrW6WUYAHaHa","BpbDr8PZaTTRcflWRp2CfwHaHa","VSsbaarCoo--93UIqmS_VgHaHo","-aSIdk1crvX1e13bGekIPwHaHa","Rk5ukTFzpoHF3E3oWosnqQHaHa","-7CC3FhynDBl-mHw6gf1wAHaHa","Z95Zmhz56cw1erhotC-u9gHaHe","kSAs8anFpG7UHFpxhf2PmgHaHa"],"Plant Stands":["6MQ-JIJgKcUojR6jH5iK1AHaHa","FqYtnGZMiloh82oAnawsugHaHa","V28kfPS__SRbtKFBbdS7NwHaHa","8tNdsW6qVuZI5stKVVxRRAHaHa","hdTVMSeHmevIvqRNOFiutQHaHa","fDl8Qj1hmBeCJKTFrLSgnwHaJe","iCXliiLpFzZz9PJwmD4AwAHaHa","i3kspvY0MNSqT6TChrIejgHaH4","Szv_9f6a5gJ8UFTqfsPYfwHaHa","Ufj9A4EuhN4gfxci02gU0gHaHa"],"Home Decor & Art":["TTXeHkZhPhRaKm1rEu__aQAAAA","_H-zDM2LJJflxGHNDPPTYAHaJH","FlIw7-LGc0-kC19_xQUqAgHaHa","qctr2DTZcVqnFZWGvas-RQHaHa","cqQOEs0V61A4tS9HJzfetwHaHU","5XiY2w2_dQMrEJL1mv9rdQHaHa","l2B7-LwpcQT2VLRkjcBFcAHaE8","AFyqcSTt5CTmfqgZga7b-wHaHa","0Fo15iUyBc69TIxBMTbDgAHaHa","4UUzBI4fPBdBGxlXoOkSXgAAAA"],"Lighting & Lamps":["v2nvb3kKis2yQlUnjhfgPQHaHa","RC-8lpqNOYpdgPpoKQW38gHaHa","E5UXGczikdBoWYc8U7IokgHaHa","yku86B_eA7ZFE_GQogk8egHaHa","_O-t0Q9tmt7JYbxonS3nAAHaHa","dqWakOFNVKAKQ2EJaWr8LgHaHa","EH7z3T4T1RbgK8cmRkWDFAHaHa","67jZSRCQxVaBXCefE8AwYAHaHa","SfXId2-Jvz5VlUtycoIMDAHaHa","Z-fbiamZ_T-qTnfs5lFshwHaHa"],"Storage & Organizers":["HccrdafB4ba34iNaKIat3AHaHa","cnYpfkBtia471vfRLXbf6gHaHa","sc-9nKNZH65AVrkmXauXowHaHa","N63gJWKJAmviEASuquTwywAAAA","wAwu5FzsolG9G-0hY0QV4gHaHa","azNEFxzidjTRIesjlBZ2bAHaHa","ZN-6AASNxcjoCH-LUMYD-gAAAA","_QoHffRoco8zpa5KIKI1KgHaHa","EeC1aC7WgUVm9w8fxcCKVQHaJ3","7S_-L6Z0Cl_dbEAGKJpGXAHaHa"],"Smart TVs":["4gWRUiYtyKspIVtmKk41mgHaE1","1D50ehdIyozv6AXI1swzPgHaHa","h2IUJO0a7d1cbpMIPliIZwHaEt","S1UBXNlI5yWgeUL0A7rKLQHaE1","S9lFW9b_YVcFH7KWb9eFJgHaFS","KE4gqbml14Uen7pb77M_wgHaHa","4ITtPnYj71bCa-8zwo8E_QHaKg"],"OLED & QLED TVs":["x-lTqGj85PmJj6mAyrf37wHaE6","avahamjDTI4S3YlDwb5_zgHaE8","614fDG3OcM-KFcJt8OwqsQHaEl","40AdvytkisVrCxW6pzANbgHaEl","wMPER5r74AV0BEIB1tNxogHaEx","6Wri2BEgemcwYjiCo1uvUgHaEl","snaqUxy7ctrQjG5atVSh_AHaF6","rSgBhs1N9ymuXAERCbolJwHaHa","ZR24EVQO-nneXvr9JTc4vwHaHa","3eePJ9rnQG1rpoSjDBdE4AHaHa"],"Refrigerators":["OvwiN6qBz-CPjr4anbgCMQHaE6","0rHRePay6sTkRZE5DdjJfwHaQy","O-2gOelb11-wcQ6kOacgOwHaSX","gt31lZ1VufD7WMi6oMYm-gAAAA","uVO2rYtl8PFV-qIJJ-R6rgAAAA","xq-7AyMc8kDkw4yJWC9iewHaHa","PraZm9NqfUweyn76ADvL1AHaHa","fDcpgJ8Nt8AI22ZpGps3SAHaOg","JpdXr7WShb6Ug-ZX_9VDMQAAAA","_VLtu4Bhi2nmVyUu7BGBUQAAAA"],"Washing Machines":["AQm3h2fRq_M_XAKiNMSckAHaHa","LEMAdZUnjR9zRSVi8uu6zAHaMI","sp3B2Unec--7sW5nlYAuQgHaHa","DKgQqZYOw1hAG_tqxSUO0QHaHa","wdxwRHsuG2E9PR8jfisr5wHaJd","sYPsGQO-1ECziGIGr8dB6gHaMJ","7KLxtjkWSQ7dlk_UytcLMAHaHa","A7BVIKiQsTt6BM-1PJN5wwHaE6","NmDwoxL1C4FTOl4VWBb-KQAAAA","zFyclZMXjz1CYYa4YJiZnAHaHa"],"Air Conditioners":["AIO_Gok7degf2aQAfiqJLQHaHa","GEmFMwpXJpaXN-o5KnBQ0gHaHa","DjbhrEiI2RFBmLfM_LOguAHaHa","5MUe5DwXlHyu7IIG8uQr_AHaHa","QyAlxfPrg2yDbok1l8S6awHaHa","R3xFUZV9OyB-dFxf7hzAFAHaHa","SMyweqXEjpbPMXF2YU-QkQHaHa","D7NrBdCQCpukwjuGuuIfiAHaFu","kdMys0NLdYjNTtEGUfOXewHaHa","x8lWGyEjL2gK5M__Nj5niAHaHH"],"Microwaves":["U1pUnFXNekXUnfalyYcMkgHaEc","gbU6pKi3ZQPDtIA3yRIH9gHaEc","stl-n5Qc9hLz1Vm_K3iepgHaEe","7CqdVsBWFrBJdcdc9bsiiwHaER","X-dLm60LUDNJjnHaTukNVAHaHq","T94rC8nI1s-SPISvM9yxpQHaHa","ui1AKdVXhBmq1hSDoGAldAHaEc","rie1UlSeIV8rKtZaoqo62AHaES","RgbAhRD0qv8u6ZaFI0m3fQHaHa","2X85km0vL8l2g_SAporY7AHaEc"],"Chimneys":["m3TwxHJ5qgm04Jh0zLPvHwHaEa","rsT8SeJ935oSaD80K_zUswHaEl","O9I7oJczxJ-LkJaqEsa_wAHaEy","H7nBy7ixeQFRXzGqoKQkgwHaHa","vxZqUzKtFgm0CuHhYzztRwHaHa","kram98u-Ncd4ocrW8dbw4AHaHa","M70kHqyZqaPiee-d4BY_XAHaHa","STQ6g4CFwB2DtYlTAm_mDQAAAA","uDbhk0U0ulNA3UIc-fK6_wHaHa","Jv_6g3bmhKP4gmBRTSYMXgHaHa"],"Vacuum Cleaners":["wYDtHsDEGYDbkIFfTzVbOQHaHa","vfJJFO5C-uBzPTUgLW-YgwHaHa","d-P84M82gcvoJjK5mXzvTAHaJi","iHz3qr0pM48zFXgAsbtEjQHaHa","_yKZog022oe3N7d6g99JGQHaHa","eWMsfMXITsKqdHLQJQ_V9gHaJi","6utC5sOjnhS9IQYtIe38CwHaJi","iHgP9kfGiAQZhZeZfA7GYAHaHa","QixCuB6Yc0V6vGJ4zHOTSgHaHa","E3XDLuDG8CfPyInngz0_LAHaJi"],"Geysers":["zZCHsxKQMoMtGsHAQvt-LgHaHa","JBL-vmvDkxH8YpQ4f2Gt4AHaHa","lXJgAHNmkZBUHW3h6N02PgHaHa","KyfV9PGb4JcZfsNv3Z53QAHaIy","iMcmBw03gLCvzBDLUVijMgHaM8","Oghz4LjteMeLXvlUxgnEGgHaF9","xK8pIF91DrnXRYmFyoQLegAAAA","J0wEaQSJCJRGlAnREjp7MwHaHa","hrgXR16i36Ki7CzH1Sj-UwHaLM","dR2WHqyadcPWZ0ierdi3-wHaHa"],"Air Purifiers":["JffN1V9h7HzJRNDGYcn8cgHaHa","oPvCfSmHrrp2u3K4Y5bylgHaHa","ojiLNtGnqpsVqIUFhACdGgHaHa","9r5z0YS2RPxpiGXdi5SWbAHaLH","BxbT5ENn6Wl-qs7C2XX8DAHaEm","icLAODV7H8RpgDU-ohQmigHaNq","E22niTVmaqoTKUIhDswcEAAAAA","pmTwFPhxiQuxRsKKvMVAZwHaHa","jX36V4-oSNu41l8X1O7m-AHaEX","Z6KAS7loztkqdJkaNmQUBAHaO7"],"Perfumes & Fragrances":["E-61Ch887UU5meWugeEmKgHaFS","ZweMKtMpd1kFhdHfurFaWQHaE8","4XRadm2q8rzohNwLnA2uGAAAAA","GBn_xjRqXjQSVMdG4FbB1wHaHa","o9OvqVpueBdNO0LQ-ZWDWQHaHZ","BENAwgSpLrC4kNKF8bWOWAHaE8","2LKqXVkTOGq91FPG3EC14QHaHa","eOgDOW-N6gKASsigC3VtEgHaHa","QCz0o4psUxLdxdcikFhhWgHaHa","Pd3TTcB7uMWhPan-9taRlwHaHa"],"Face Serums":["3cwLPgjVyzYY3jEMEeU4FwHaHa","v7spi_RZWfAsNhtmiPZrpwHaHa","SlUW7TuBHzTx4xb8UIZd5wHaJD","pp6sQeFaDjOm0DY_kAAZhgHaHa","9aozg__Nn3qWcIKYTl1Q-gHaLH","nbYgsY1KZZXpu-4822chEQHaKd","kRb3GdiaEZgcC4DTjzz25QHaHa","0PkPEDYo-Zs3d2YbG47XTgHaHa","Qcwrm28yBekHq2HsgN_IogHaHa","Te5VJIKbImXN8rgECwBGxQHaHa"],"Sunscreens":["8wh9bya8xiFKu32VwLdPIwHaHa","roi2RqUphM4RJj08l_UaSgHaHa","RBy4q_DMbDF0Nqum79KKGwHaHa","IWvcBR8wkQ_RBuWS93PdIwHaHa","efZON179ebn3VpiG2mCHeQHaLG","xFYzgFEIgliqUHwL-3TGVAHaJ3","bWXOJkIJ7PkP4gEawlt9yAHaHa","pq5Ylqmiutt-yzVbSrxmgAHaHa","dNZERzl73twGvQsu4HhgUgHaHa","5hzRr8t_ZIZJgW5ilvKtOwHaHa"],"Cleansers & Facewashes":["4JI93QM5v0Yj1yboIn4TdQHaHa","HH__9iE-92P3I8T6JqcIPAHaHa","uEhfMDrjuY-tiwVgcXVpkgHaHa","vtEd_rjmb5bI_lR58fnyKgHaHa","a3KTUhGfCpyQzHdxr9LwMgHaHa","adjtz-de2AfNkl1HJ7atrgHaHa","NkgpbAwrjtCfA6MXj1XplwHaHa","yI6WsoCJ3uADSzutnTgZAAHaHa","vtjyQc5fjlVHku_8X0r17wAAAA","ZFakv-Owh4bVYQHxGwmYswHaHa"],"Lipsticks":["eTWiVuuE9v4gDHzx8qc8pwHaHa","0Hdktr--vNtEAMMmIEr7RAHaJc","kfkI3n6bog29eFJj18AtagHaJc","_E64wqw0tIx6pVuTTUOhDwHaHa","FEHZ_aCJIg2wvcAtrnzwKQHaHa","G9EvjPv1uONBCi2ZdeEQIgHaHa","hSnCPYmYcxHvRjwJQ9uJmAHaKV","8Wp5IfuXODFR7C4iqUCyHwHaHa","IjEANlXMkvEhBNQwFcxKLQHaEs","zA0xnpWtXPTOEcOfbA95MwHaLG"],"Foundations":["n8Zrpv5EAyUx6Qz9UrYMiQHaHa","4Yw5d9q9_M5FlGY6JM7IoAHaHa","5xTALCsxkyoNl00iz497gwHaHa","xTY1muax0rQqJW-HErR0tgHaHg","4nqHppNGRiBH9lBZAnSaDgHaHa","h8v-HrR06_tEuWTmruTA0QHaHa","xGoR1R_Cbo-R31RMcrOm9gHaHa","2CIyBXSjZcGovvPhicoI0QHaHa","CvYUSl7p5cRVumEdqyAQkgHaHa","EfYZ9jBj-ncGCOh4nxIm4QHaHg"],"Hair Care":["bBHLh4fH4Dqtwqqws9GxXQHaHa","eeo44si_jkCrUZ9jIThlsAHaHa","8d8tdbvQE5Iay0t0Y7RCCQHaHa","N2zQ-RrHSwUlNNxgIl-pNQHaHa","YmUyKRSPsuScFecfIzOZMAHaHY","osI1AAeT4eKMx_lRDIZNmwHaHa","hFNGC4MFidNYBZ_kE0ZZaQHaHa","QDHCISi0w4YplmRs1gVewAHaHa","X8jVKBEWKc1N6ipM6exuMgHaHa","SHlxlg64NyxO79V7wteWaQHaFt"],"Beard Trimmers":["JWCwLJpGbCa1Fr70AkmQFwHaHa","Ygx6hRWWjP78eCemVxq5SgHaHa","F0lh2RuTxSmjHV1h8WyNzAHaHa","tcWG53uzzoV4zEunNepaOQHaHa","WTOn1EVJojfZS3RvcjR7ywHaKL","e6bbcc0RIh8-LEq1WuGN5gHaHa","VwDeBtJmZFJ3f_-O2anygwHaHa","OgqOfcjK2lGPhkP09NEn4gAAAA","776j3Ef7pmcm60pfWGn5pwHaHa","YBDHzTf9uzEY9EAlihYIjgHaKL"],"Grooming Kits":["mkLdg2DrOPG2br7b_HBpQQHaHa","2fxo7xKgo0sOQiC3MQEQuAHaGw","YN5gxD7YUBHDt-G-orDhOwHaHL","4Ltv9XRi25Cjf1HmCWdBRwHaHa","1gM7wg5yNDD_aOcuYM9lFAHaHa","rQ8wwSZSczIY17yVJz8CZAHaHp","68iphELQ_JlgtoFwpsMsJQHaHa","X30XqWLPIEsx3yroPuEDFgHaHa","z9DZYHXTSa2XKzuGU9mn9AHaEl","d4AXsZn06_EKoVK6dDYyXQHaHa"],"Moisturizers":["wSkkbSbNQcJPxvmUbtKffAHaHa","R4V9D24cgTT3Eq2ZF5_3WAHaHa","b2IUD7xRuNqFBeahdHa1vgHaHa","iloUSkihTpeK-SWuRWvbygHaHa","TFcUi29Z2uHrdEckfRVEiQHaHa","oY6H5BhU2-1Tmj3ksuHJ5AHaHa","qgFeTPbyfi5GR476UOPi9gHaHa","GBEvdxojeosHTPy-StmiqQHaHa","DaoGV-oF0rRhKGRUMxSktAHaHa","x0zr4QtoJyn4DfdJ8QIWnQHaHa"],"Teas & Infusions":["OO_5-zaLzCl39vCcESDB7wHaHa","aPaCOlBGc4gvZ3OVyM_MgwHaHa","Zrra0wIwTsSirUiJOrjmdgHaHa","euSn81Z68x69TlyPTuLGSwHaHa","fAxmfCtg9c5CFVjDmPuEWQAAAA","jhUQU64_qPEcUjMIMbmP9wHaHa","zm8OWl-J59bSfPvjlFNLfAHaHa","dyl7jUW-L1aY73Yq1D16hAHaHj","j3EFRCEyTioMWxIzPHnpmQHaHa","3vtYnAgcxVnmy7HxzdiY9AHaHa"],"Coffees":["qJsf3v1crpXGqB4rzbD8PgHaGE","H7I_ziY06mjLsDJnF1NnkAHaHa","T9GjJuHIXJHjElr2kZmfRgHaFx","QXP5J1ItHtyTlpfy6hs8lwHaHa","erXcRYPqCjktRbJOkYHbPwHaHa","sa7Ypet9IJl1kYrXCoTIHAHaHa","tXr3RjXqpsOksawga0MyZwHaHa","Tq0tTFIHnjrkRQt1zK1fyQHaHa","lnmO_JE_-c0KuIzxRPIRGQHaHa","oGBrmy7KocXQEyctoU4_xgHaHa"],"Dry Fruits & Nuts":["3TnVyBy91Nmh13ZAu2VspgAAAA","X0Ah5WhlrwA1nuW5xJADMQHaHa","x4FMXZEng1OKVJMq49lw9QAAAA","dn5rGFeT2bQDJ7oJ509LLAAAAA","C2lLVrpIJb4UNkEbCnnClwHaJ4","INKMS_CLlQWAn-o-NhmaPgAAAA","64eGzWwXa59OS0SmZ6ZccAAAAA","TSVLxgC7AchstoWG6KBQVAHaHa","rYTYOXBV_az99Wp1VHoxcwAAAA","nf23AZ6jPCD2BmldNwpUSgHaHa"],"Breakfast Cereals":["98wjnQDgkVah1tmXtfoVkAHaHa","jnp2r_50aO4ueA5YRefO_QHaHa","Aj6SxOhLZc6WLeg_3FS02gHaHa","11ZpHYtCHjMaYTwOxgjKbgHaHa","PdgvsrzJuUlDIUipc8ONJgHaHa","-xuappCngfsK48VafpEujQAAAA","QXEi3CliqgoEuSUKqLfQBgHaHa","Olu0BSgO0z9CWvA2TwYuyAHaHa","DT0yDx_laZIQpFHaNHtMJgHaHa","S6QIzs-HhN03RlOzjx-YzAAAAA"],"Organic Pulses":["vt-xP7X_qB1IYBPc3duoYQHaHa","pBh4XuSn2fzfiJpSRUzJBwHaHa","Is3wIEnPavWauuTxlNtk-QHaHa","uo1nQCNyXLDtZEetjspHUQHaHa","MMGeWhoFMHQkFxyC6ezTZgAAAA","rWOIKXqHUdiISWpz153NqAHaJf","gIOILWrE0Zc8NjJyVzY1NgHaHa","m8m4zO86gnw_kdE3vgOtIQHaHa","-_7or-Yp7LQXNojfNqfvZwHaHa","9vCCpwB_hYRiMRkfYAbtiQHaHa"],"Healthy Oils":["Ir799fauUCRvOhZgDlft9wHaHa","fAQGGg_vaWlcB1HAmiT_DQHaHa","XxdKVxK_DjmSXPUG-W5gAwHaHa","FQKJpVkiPVhoFGCHBrGwFQHaHa","ZT8cMTFNR19aM5b1_Y78LwHaHa","H3GJdgo92tnyJnUe-3wI8AHaHa","L-M3n2Ww6nqEeXf_fFXD_QHaEl","xdX53dkT0jQPRt5que8k-wHaHa","hJtADhHR3Ukak0FwNh5rdAHaHa","BQIAqmfrtOobtjR60VcbAAHaHa"],"Chocolates":["bB5fLldVi1hBnth8_X7QzgHaHa","poWXwVEohT76zW-WqyVJGQHaHa","n3uYSMrp_SAZZwJ27vm21wHaHa","chbgklZijjuV3-IMqFNEVgHaHa","2yYVreBpngvU82EZDTGorgAAAA","jPX0Yp6T3h1cSvg22CxE_AHaHa","NgNmnKSk4gb0uKhxy5jklwHaHa","jTuXk1QjohuzmldcyjO0xAHaHa","CP_tF85Ha1Bs6zdaeJyVLgHaHa","EjG_BFRJo39e1Da-HFIx0wHaHa"],"Basmati Rice":["iZTxndLA8riH2FcMZ6GVtgHaHa","9yRPi-7pCqoldokPWrFjRgHaK9","dBMG7lR8xtoGEnRL2M37VwHaKB","16ow1R3mbtUlVo1cq_TfdgHaHa","f7f4UFq_tuIddhoHAH45MAHaHa","JQSyft8mbmp581OpEe5YjwAAAA","CY1hklVf7pKbE4DQjLN-QwHaHa","_G6Jkgq9mQwO3d9HFGBqcwHaHa","BX_KGXOvjE16FLIZWKOTZwHaHa","ZmJUuvrIjF4Z7no7mpnSGQHaHa"],"Spices":["mZIltlZZ1sPxAQEhx_DeggHaHa","JS637gVItV6P5n7JUoqhcQHaHa","MdJkAW06DJBzBS_bgeWUVQHaHa","7eAjjHhVMQQ0kiOcoFmeOAHaHa","3LR6k8TlRo8FJ3PJLSHrlQHaNJ","svZIWR0zDNVzQj3OLJencQHaHa","FL_eXwuiWNGknWenbHFNyAHaHa","_zHouaxG5g6zEV085fw6qgHaHa","HrjtGP7kmVX_1AIXppGw3gHaHa","_9Qj1S9m3G0ndcq-3oBO2QHaHa"],"Health Drinks":["xHC4R0uRoKkYd6rf8n9uiQHaHa","71MJCm3_q28MPIapurmecAHaHa","HDWmAxotqyK6xPs2tA8HzQHaK6","lyCA5sMvoRJ81P2BO7QjxQHaHa","QhUPe6f-vVaFxTuMKXyrzAHaHa","oPk_F8lu6jOjBKDESXLjRwHaHa","GHvi33VdsAWewLqIVHSbbwHaHa","jT-KluTc_mBAtN3SFo94jAAAAA","7CUcr51Modzqz7yvav0kZAHaHa","7UzVynwQOHE4bm-VFGur_gHaHa"],"Cricket Equipment":["BxE67_gxOZeTrRMudCfUkQHaHa","YLZ-WOFyNxoHtO-slU0o2gHaHa","vdcnCrPKQAaWbbGR0TvkfAHaIl","87LWAClQZ3llN-wWRfe84wHaHa","xpaIeR9GYGMf3UaZVNBz0AHaJ4","jKnCdAAf65DzYExWEfvUMwHaJ4","e2c97g0z4HP0vfke1aJfXgHaH8","GnbJkie8V-d_LgNQw638NwHaHa","jUQCfvGXHFUcd158RGimugHaHa","UZVwByOYEPtLi3h3pLWRFQHaHE"],"Footballs":["2FpHVMZtkA7GY_jflIwJ7gHaHa","FCD7UNN5YteTvKN3vJ3i7gHaHa","aUTJFdGlbUpV6_ChyKJ61wHaHm","JjGYPIyR5IvruRZnKiH6NAHaHa","jKsd-CAHOD_OvIos3Rf2oQHaG4","5uKfWlwmymq7SE4mTaZqwgHaFo","lFDk4rHHPikD9OtHwFGG1AHaG0","tFleZuQmg3KXuULIkBV0QgHaHa","CanrYfmY4puFy6Z9h1gygAAAAA","Y94D8HDcOSzsoRqLYKvsxQHaHa"],"Badminton Rackets":["6X1yZk2i06TVOvxfSTLCHgHaHa","a7E3ICzfmcHBol9q3TnFdgHaX5","E7Ratnd-BYJIGNyFym-z-gHaHa","UjdJic2uI5D6HWVv5UUelQHaHa","uy2lxOidu0GDbKJ-GAg0CQAAAA","BIaG4enCsc10QfU0Ot4FYAHaHb","-L-A_OME041uvEcgpsFy2QAAAA","XZyKq7JEUFcuDLAomKM1cwHaHa","O0R2Zpl7mHoZRRgzYkuZwQHaEl","GiXZZky2q6FRr-jLCJWIRAHaHi"],"Dumbbells & Weights":["lfVki-dB7WTlLqbiBncUuwHaHa","9gDHl2q-2XV41AWjAJ9ewQHaHa","XaEKcu-7_dvpGl0gDOV2dgAAAA","EmYDvnoXMRKP41Oy8Dp8mQHaHa","oOvBa34NieRVm7N_OT4ypgHaHa","XXxrGBX-IuAJ7b1GHG3EPwHaIg","qCYP1DAywc4tOYS-219aRAHaHa","TOJzmnTG1R2O38s-34MWGgHaHa","ZeGuIy_aXAWw5dvaEBcRPAHaHa","C4SSDeTQx2szVdEaVRY_cwHaHa"],"Yoga & Pilates":["UPG0PXikU9bwa_LHDZ53fgHaHa","S-RR9iR81kV6v5xDfoO8vwHaHa","2mQvPPqmPKDuxiBS2oP1hAHaHa","nW2zf_CnUh7smc7DJBymdQHaHa","PCjrCXAjZNF4O7Euiaws5gHaHa","G-Om33-WZyzqevo2VjqsHgHaHa","Q2bYqrDk37v2SEw-5oXyPQHaHa","DmW1lnSXtWGTWhm3GO6bvQHaHa","h7426buLa_U5QXt9YcVPHwHaHa","1FnvrBPsvQe1yWAkDLeybQHaHa"],"Treadmills":["-OFRWlHJ1vWS08JguLlUawHaHa","OjA4Fmm3LTcuxipbP3mhOgHaHa","T07PFLWHbXjlfDCIrtczaAHaHa","eBk6lff9Fv7nGEf1AlQ5ZAHaGz","Z8vy7iybuPl9_ESxMqk_CAHaHa","pNoWCd-w2SJcBuZ6PgNLLAHaF0","fxGmYmZhENbBDuI10Y4CGQHaHD","_lI86rjnYIiRcYZhmNyrvQHaHa","hTE4eh2chaecxtIv3LB5qgHaHa","jxVsHY2rGFb8Hz855CUngwHaHa"],"Hybrid Cycles":["jSLs4GBUU1rz09DyQLoFqQHaHa","9aGwKwZeqG2DEBXNNFKHOgAAAA","UDhnBgBEpzLAk_LrnBj7NQHaEm","ZuvQfp4SMnriMPWLOb8K-QHaF1","hlyD-vdFxniI2uQhNKaDQgHaHa","gsdNbrEVHMw_8n9ZnbeOYgHaE3","j0TsSaNoJ8uxMz5wVvLx8gHaHa","BaKxRSAHygyGIJdaBgz1vgHaEj","svdp-3VDxwJSVccE7FXWAQHaHa","7DQbrXbHVQmO_jK41VPJLwHaHa"],"Fitness Accessories":["ZMFG0HD8KR4hGaFn5glvIAHaHg","zsUz4NLzb6hd1k72-rFbpAHaHk","yrh3GnjByqVJSxX0q1IIRwHaHa","mYvo03sEG3pWJxsPJ9NEzAHaHa","FLJEiG2V7DILrWnxKeQVnAHaHa","XnwpHO-ayHSrlUsfd_dvAQHaHa","6wCiN6LHTyeH3yT34fs1HgHaHa","WAr9yYR7OErwrNWAlY4KPAHaHa","E7s0SwG2PPmX8ia4cwgtIAHaHa","Cy9lI5xTkjNkxCTx_tN0sgHaHa"],"Swimming Gear":["zZS-rFx-57XXc1-0ckJkywHaGb","r_8lRzSddO-bPdc-zMGgiQHaGG","mYreP10yQQM3zBZrkcP-CAHaG1","JNbpoIqmreOwk4902Qjo6wHaHa","PQeWuaiR7pgDaakezD6aOgHaHa","_Rbqgvoi4wXMd6awL7NvHQHaHa","h9fTzVRGXZ0kd5l2xZgwWQHaGe","t8Xr51x6EPnk4ha1VO6UaQHaHa","bvHpXepDxkLH-h3qtHSFngHaHa","8ihgTqz0WZU_uDM56GSZnAHaHa"],"Sports Footwear":["oepHy07RwN_jFUzG5jGz0QHaKA","Vr3YBknain8zko8UisjVRQHaHa","JhVrEqnDBJd3fll_J-OLEwHaHa","NkDACFnEnKfCLcTKrOQyzwHaHa","JkLWLbj0E5fgLj0DYrpdKwHaHa","4tgwlpW_VJeKY2hOr7RBfwHaHa","mw71cgD-BJXxo-w1sQG8HgHaHa","-Hse7G0fdmVLLq9U0Y_TcAHaHa","hsifxHkI6AHTIsX7lAwJSAHaHa","1fJ04wHt1qU3CB5Wf3ThYgHaHa"],"Fiction & Thrillers":["Ph1Qk_JAkvCSEbLBoo1lewHaHa","1AoLR1wOmOFuFb6ept_HFwHaFj","mOQVnWiLE2bHpbRmeqWTjwHaLX","Exrv4fBrVqxST17-kCImtQHaD-","6wowqXtFlg0ErjO-oHN6dwHaE8","spi8yONd3oiw3fKvwY1r9AHaEL","Uey6PQLtrXEExbCPiGah-AHaIB","q7KK3nmzEVvHvVvHU5zOqwHaHa","iu-cMXetD-TgVYgOpcxu7AHaJ4","kRXiEjbjDG8q91plSO8TygHaFR"],"Self-Help":["O2tVfu_xSXcb5LQYw4aGrwHaHa","0TQkIeQHzAo7i5164FiEyQHaHa","Kedfj33HJOVnDmHIAMP7zwHaHa","AyQybSZRduzP8KU8VFQ-kQAAAA","lbwpoSdF-qTKaYRjGnKT3AHaHa","3_0NeZadINertLbIKVS9XwAAAA","l8unQhAlWgt7IU-nDX8huQAAAA","QYYOFdutOVI-ww_ciMCO-gHaFX","szC8gqhEdB0u8AcBPnRsxwHaEU","n_ZKFUr5sdWZi0UkUu8-KwHaHa"],"Business & Finance":["PF9oq_1h61vbgGHCypCUEgHaHa","WuFYiP39mMkCdGbhZFl_8gHaNK","fhIVP49jyU51WcOVmYtYYAHaHa","SU77YIVBNJZu1U7I7cx_CwHaE8","dAh638urBrukkcQ_qGy_yQHaE8","_Kjk6TDtaHbHYrhNzPbfzwAAAA","pGx-nluIizu-K9DNtFK2jgHaHa","jilNvieP18epWOwzDguuUgHaJp","kbbGJq107s83HRMN8U8gbQHaHa","9wg8kJI7XGNJT4a12vE2KAHaLG"],"Academic & Exams":["-9Pa7nOf4ftvYRXhG_GQBQHaHa","Pew2-TU_AOurOj7odIVUdgHaKU","cHQbrCahDEqqvIb49maEwQHaJ4","t3M1Mg0xQ8GGpQXEnKm9HAAAAA","0uPkw-1QZYDu8dnv1jgbAQHaKd","LoQIM9_JrLP4wFmYA2IVJAHaJ4","UmIWv_IR3cxZqQnNRKvC4AHaHa","-L9JbcZV6LfgplVUXo9V4AHaHt","HTIfy10x7wdqnv7fzfWp1AHaJ4","Z5S6p33PfrpKdsHNrNVyjgAAAA"],"Graphic Novels & Manga":["tw1VZaK7zEIXtD9Ppqs3jAHaLH","PR12skpiTvWsiweTGB_6dAHaKl","gaMaF_gpT1ZrL_MoR-Dw-AHaLP","0SnA-2-OdtNluL6vKuZkDgHaLc","d7v55HhEifHlf8z_FZCZpwHaLY","cGeDAeFWulMUVFdzEyrIOQHaKl","XCUsgneI5wV2q_Get0F7awHaLf","gs8QSCESXyLJN-kZueeDwQHaLY","8x7CnukqPWO-gDmlXMWpXAHaMB","qHXJ8vW6hsx0vIjkOp59HgAAAA"],"Biographies":["f99APqojMSCJja9fvP4QiQHaHa","PL3LXpMa4nP6AiWBHlZbyQHaJy","Ag097DEjJeaJoQzCoNH14wHaLV","KrLg79AdcAhRWXH3S8LzjQHaLY","D3mEYDHeV673htPFqCjiyAHaLH","bfcr4-EPVYO-shANpKK7dAHaLY","gJgVUN_W6lJq0UFiHRq4nAHaEQ","3BJE7zftLp2E-8RxH8qzDQAAAA","UaRpF1aW7FKu4yjSa9_syAHaE8","ddOJBEKcPEVVGCGsKWPbEwHaHa"],"Children's Stories":["Xq43VOx0j3K-vTKdT4m3rAHaHa","410nOfhJhU5rNKlM5dtMVwHaHa","kgXEG9S-tb1ILq-zeqZlIAHaHa","CrMlGwmxDbLgoGII5wZ7rgHaKl","K5WBe7cLCgij3VdRIB-RiwHaCI","gpEHCr7EKj0yTuMEJyRC9gHaLa","bqV3SC82RawZV_FSLvXIawHaHy","p1od7-gG4gL9S8uZfWk-jQHaHa","rKmrC3R7J2gas8tBBPFw8AHaLX","wXExEFtKSJDOJvJYhQrkhwHaEy"],"History & Politics":["p34UFBctbWZz7sOSssNNBQHaJ4","5myzymgAUAtSBMrb0arTeQHaHa","GMF-KVW8WDRG8OgYizFjSQHaE8","CJ_iVEABkJdtxe5tpjE_SwHaHa","gHM0Oc2kAlA-_TOxa6-tuAHaNJ","7UTt53BD961sC37vyYH1swAAAA","Abax2CBimWgIFuYwDCA6pAHaJ4","S5oO6fpAohfdc_x67krR8AHaLG","m51OlvbJ73ebQgvm5QpYBQHaKB","MZBEONSCrLhSk72cNkq8SwHaHa"],"Cookbooks":["YkRhA97p8vkqKpLOaAohrAHaHZ","LoTvwkiAjK9vOpcTL4kn_gAAAA","bUj1PK7GizFG648As2q__QAAAA","Lq5ILdEIYHWjlUbhGmKD2wHaJW","A0fsilO_qEi3XnULrOaapQHaHa","M7Q_eGk6l3QHmm3mvgd6yAHaLH","gKGSodkupOY3Y_-QMCQNtAHaLH","JwXEcxTTxtxHkQxE0S1AbgHaIx","k025hHHVzw3PscSHehEq1AHaJl","5rSFXO7CCEeqp-BWdWQmagAAAA"],"Philosophy":["pK2qs5VLOAOc6ZofAqgImQHaLi","87TNIvPIWkYQYDOTe-Sf0AHaHa","xxbK92GIVy2YWTFInp2_iwHaHa","wTcaU0yl3MG60Bt3xoBjYgHaLb","NE55QgwJTD3I_e6DCr8XGAHaHa","LHnRYgJCUo-E_2aZ4vSSjQHaHa","Ny8MC217c0zzxIB50GGq1AHaHa","phf8OR5eGg9HN8WNEC3wYwHaLX","ElbPMh707CXGtUP9zoPA4QHaJ4","JuB6weEtDnm5I6J6dU1XEAHaHa"]};

const SUBCATEGORY_BRANDS_MAP = {"Smartphones":["Apple","Samsung","Motorola","Nothing","OnePlus","Google Pixel","Xiaomi","Realme","Vivo","OPPO","POCO","iQOO"],"5G Mobiles":["Samsung","Apple","OnePlus","Motorola","Vivo","OPPO","Xiaomi","Realme","iQOO","POCO","Nothing","Google Pixel"],"Gaming Phones":["iQOO","POCO","ASUS ROG","OnePlus","Realme","Xiaomi","RedMagic","Infinix GT"],"Foldable Phones":["Samsung","Motorola","OnePlus","Vivo","OPPO","Google Pixel","Tecno"],"Tablets":["Apple","Samsung","Lenovo","OPPO","Xiaomi","OnePlus","Realme","Honor"],"Feature Phones":["Nokia","itel","Lava","Samsung","Karbonn","Micromax"],"Fast Chargers":["Samsung","Apple","OnePlus","OPPO","Ambrane","Spigen","Anker","Portronics","Nothing"],"Power Banks":["Mi","Ambrane","URBN","Portronics","boAt","Anker","Spigen","Realme"],"Phone Cases":["Spigen","Ringke","ESR","Apple","Samsung","DailyObjects","Caseology","Kapaver"],"TWS Earbuds":["Apple","Sony","boAt","OnePlus","Samsung","Noise","Realme","JBL","Nothing","Boult"],"Laptops":["Apple","Dell","HP","Lenovo","ASUS","Acer","MSI","Samsung"],"Gaming Laptops":["ASUS","HP","Lenovo","Acer","MSI","Dell Alienware","Gigabyte"],"Smartwatches":["Apple","Samsung","Noise","boAt","Amazfit","Fire-Boltt","Titan","Fastrack"],"Earbuds":["Apple","Sony","Bose","Sennheiser","JBL","boAt","Noise","OnePlus"],"Headphones":["Sony","Bose","Sennheiser","JBL","boAt","Skullcandy","Audio-Technica","Marshall"],"Bluetooth Speakers":["JBL","Sony","Bose","Marshall","boAt","Tribit","Harman Kardon","Ultimate Ears"],"Cameras":["Canon","Sony","Nikon","Fujifilm","Panasonic","GoPro","DJI","Insta360"],"Monitors":["Dell","LG","Samsung","ASUS","BenQ","Acer","HP","MSI"],"Keyboards":["Logitech","Razer","Corsair","Keychron","HyperX","Redragon","ASUS","HP"],"Storage & Drives":["SanDisk","Samsung","WD","Seagate","Crucial","Kingston","Lexar","Toshiba"],"Men's T-Shirts":["Levi's","US Polo","Allen Solly","Peter England","Puma","Nike","Adidas","Jack & Jones"],"Shirts":["Raymond","Allen Solly","Peter England","Louis Philippe","Van Heusen","Park Avenue","US Polo","Arrow"],"Jeans":["Levi's","Wrangler","Pepe Jeans","Lee","Spykar","Flying Machine","Mufti","Jack & Jones"],"Trousers":["Raymond","Peter England","Allen Solly","Van Heusen","Louis Philippe","Park Avenue","Arrow","Blackberrys"],"Kurtas":["Manyavar","FabIndia","Sojanya","Raymond Ethnix","Vastramay","Kishtwar","House of Pataudi"],"Women's Sarees":["Kalini","Nalli","Satrani","Mimosa","Kanjivaram Weaves","Banarasi Looms","FabIndia","Suta"],"Kurtis":["Biba","W for Woman","Aurelia","FabIndia","Libas","Global Desi","Indo Era","Anouk"],"Dresses":["Zara","Vero Moda","ONLY","Marks & Spencer","AND","Forever New","Mango","Berrylush"],"Footwear":["Nike","Puma","Adidas","Skechers","Reebok","Woodland","Red Tape","Crocs"],"Watches & Accessories":["Casio","Fossil","Titan","Timex","Armani Exchange","Tommy Hilfiger","Fastrack","Daniel Wellington"],"Building Sets":["LEGO","Mega Bloks","Funskool","Smartivity","Sluban","Peacock"],"RC Cars & Vehicles":["Hot Wheels","Maisto","Jada","Rastar","Wembley","Baybee"],"Action Figures":["Marvel","Hasbro","Funko","McFarlane","Mattel","DC Collectibles","Bandai"],"Dolls & Playsets":["Barbie","Disney","Fisher-Price","L.O.L. Surprise","Funskool","Baby Alive"],"Board Games":["Hasbro","Funskool","Mattel Games","Ravensburger","Imagimake","Skillmatics"],"STEM Educational Kits":["Smartivity","Skillmatics","Imagimake","Einstein Box","PlayShifu","Butterfly EduFields"],"Plush Soft Toys":["Dimpy Stuff","Archies","Hamleys","Disney","Mirada","Tickles","Babique"],"Electric Ride-Ons":["Baybee","R for Rabbit","StarAndDaisy","Little Olive","Toyhouse","Chicco"],"Outdoor Play":["Nerf","Hasbro","X-Shot","Funskool","Cosco","Wembley"],"Puzzles":["Ravensburger","Frank","Funskool","Imagimake","Smartivity","Skillmatics"],"Cookware & Pots":["Prestige","Hawkins","Pigeon","Meyer","Vinod","Wonderchef","Bergner","Stahl"],"Air Fryers & Blenders":["Philips","Prestige","Morphy Richards","Bajaj","Havells","Wonderchef","Inalsa","Agaro"],"Water Purifiers":["Kent","Aquaguard","Pureit","Livpure","AO Smith","Havells","Blue Star"],"Bedding & Linen":["Wakefit","Sleepyhead","Sleepwell","Kurlon","The Sleep Company","Duroflex","Bombay Dyeing","Spaces"],"Curtains & Drapes":["D'Decor","Urban Space","Home Centre","Bombay Dyeing","Story@Home","Spaces","Cortina"],"Ergonomic Chairs":["Green Soul","Cellbell","Wakefit","Featherlite","Da URBAN","Sleepyhead","Urban Ladder","beAAtho"],"Plant Stands":["Plantopia","TrustBasket","Ugaoo","Kraft Seeds","Green Girgit","Urban Plant","Solimo"],"Home Decor & Art":["Home Centre","Chumbak","Nestasia","Tied Ribbons","eCraftIndia","ExclusiveLane","WallMantra"],"Lighting & Lamps":["Philips","Wipro","Havells","Syska","Crompton","Homesake","Crosscut Furniture"],"Storage & Organizers":["Solimo","HomeStrap","Cello","Milton","Nayasa","IKEA","Urban Ladder"],"Smart TVs":["LG","Samsung","Sony","Realme","Xiaomi","OnePlus","TCL","Hisense","Panasonic"],"OLED & QLED TVs":["LG","Samsung","Sony","TCL","Hisense","Panasonic","OnePlus","Vu"],"Refrigerators":["Samsung","LG","Whirlpool","Haier","Godrej","Bosch","Panasonic","Voltas Beko"],"Washing Machines":["LG","Samsung","Whirlpool","Bosch","IFB","Haier","Godrej","Panasonic"],"Air Conditioners":["Daikin","Voltas","LG","Samsung","Carrier","Blue Star","Hitachi","Panasonic"],"Microwaves":["Samsung","LG","IFB","Panasonic","Morphy Richards","Whirlpool","Bajaj","Haier"],"Chimneys":["Faber","Elica","Hindware","Glen","Kaff","Sunflame","Bosch"],"Vacuum Cleaners":["Dyson","Philips","Eureka Forbes","Agaro","Inalsa","Karcher","Kent"],"Geysers":["Bajaj","Racold","AO Smith","Crompton","Havells","V-Guard","Venus","Orient"],"Air Purifiers":["Dyson","Philips","Coway","Mi","Honeywell","Sharp","Kent","Qubo"],"Perfumes & Fragrances":["Dior","Chanel","Giorgio Armani","Versace","Calvin Klein","Davidoff","Titan Skinn","Paco Rabanne"],"Face Serums":["Minimalist","The Derma Co","Plum","L'Oreal","Deconstruct","Ordinary","Foxtale","Garnier"],"Sunscreens":["Minimalist","The Derma Co","Aqualogica","Neutrogena","Dot & Key","La Shield","Re'equil","Dr. Sheth's"],"Cleansers & Facewashes":["Cetaphil","Simple","Minimalist","The Derma Co","CeraVe","Neutrogena","Bioderma","Mamaearth"],"Lipsticks":["Maybelline","MAC","Lakme","L'Oreal","Sugar","Nykaa","Swiss Beauty","Revlon"],"Foundations":["Maybelline","MAC","L'Oreal","Lakme","Kay Beauty","PAC","Faces Canada","Swiss Beauty"],"Hair Care":["L'Oreal Professionnel","Matrix","Tresemme","Schwarzkopf","Moroccanoil","Minimalist","Plum","Love Beauty & Planet"],"Beard Trimmers":["Philips","Braun","Mi","Vega","Beardo","Bombay Shaving Company","Syska","Nova"],"Grooming Kits":["Philips","Braun","Beardo","Bombay Shaving Company","The Man Company","Zlade","Vega"],"Moisturizers":["Cetaphil","Neutrogena","CeraVe","Minimalist","Pond's","Dot & Key","Plum","Clinique"],"Teas & Infusions":["Tata Tea","Taj Mahal","Wagh Bakri","Organic India","Tetley","Twinings","Red Label","Girnar"],"Coffees":["Nescafe","Bru","Davidoff","Continental","Rage Coffee","Sleepy Owl","Blue Tokai","Country Bean"],"Dry Fruits & Nuts":["Happilo","Nutraj","Farmley","Tata Sampann","Wonderland","Solimo","Urban Platter"," Rostaa"],"Breakfast Cereals":["Kellogg's","Bagrry's","Quaker","Yoga Bar","True Elements","Pintola","Saffola","MuscleBlaze"],"Organic Pulses":["Tata Sampann","24 Mantra","Organic Tattva","Fortune","Natureland","Pro Nature","Vedaka"],"Healthy Oils":["Borges","Saffola","Figaro","Fortune","DiSano","Del Monte","Oleev","Leonardo"],"Chocolates":["Ferrero Rocher","Cadbury","Lindt","Hershey's","Amul","Toblerone","Galaxy","Nestle"],"Basmati Rice":["Daawat","India Gate","Kohinoor","Fortune","Lal Qilla","Charminar","24 Mantra"],"Spices":["Everest","MDH","Catch","Tata Sampann","Badshah","Ramdev","MTR","Eastern"],"Health Drinks":["Bournvita","Horlicks","Protinex","Complan","Boost","Ensure","Pediasure","Milo"],"Cricket Equipment":["MRF","SG","SS Ton","Kookaburra","Gray-Nicolls","DSC","CEAT","GM"],"Footballs":["Nivia","Cosco","Adidas","Puma","Nike","Vector X","Kipsta"],"Badminton Rackets":["Yonex","Li-Ning","Victor","Apacs","Carlton","Silver's","Hundred"],"Dumbbells & Weights":["Boldfit","Kore","Aurion","Cockatoo","Protoner","Kobo","Rubx","Strauss"],"Yoga & Pilates":["Boldfit","Strauss","Lifelong","Tego","Decathlon","Urban Yoga","Wiseliffe"],"Treadmills":["PowerMax","Fitkit","Lifelong","Cockatoo","Durafit","Sparnod","Welcare"],"Hybrid Cycles":["Hero Lectro","Firefox","Montra","Cradiac","Urban Terrain","Ninety One","Hercules","Btwin"],"Fitness Accessories":["Boldfit","Strauss","Nivia","Cosco","Kobo","Vector X","Decathlon"],"Swimming Gear":["Speedo","Nabaiji","Arena","TYR","Vector X","Cosco","Boldfit"],"Sports Footwear":["Puma","Adidas","Nike","Asics","Nivia","Vector X","Kiprun","New Balance"],"Fiction & Thrillers":["Penguin","HarperCollins","Bloomsbury","Pan Macmillan","Hachette","Simon & Schuster","Vintage"],"Self-Help":["Penguin Random House","HarperCollins","Jaico","Simon & Schuster","Rupa","Hachette","Fingerprint"],"Business & Finance":["Harriman House","Penguin","HarperBusiness","Portfolio","McGraw Hill","Wiley","Currency"],"Academic & Exams":["Oxford","Pearson","Arihant","McGraw Hill","S. Chand","Disha","Oswaal"],"Graphic Novels & Manga":["Marvel","DC Comics","VIZ Media","Kodansha","Dark Horse","Scholastic","Image Comics"],"Biographies":["Simon & Schuster","Penguin","HarperCollins","Little, Brown","Crown","Bloomsbury","Macmillan"],"Children's Stories":["Puffin","Scholastic","Bloomsbury","HarperCollins","Usborne","Amar Chitra Katha","Ladybird"],"History & Politics":["Vintage","Penguin","Aleph","HarperCollins","Juggernaut","Oxford","Roli Books"],"Cookbooks":["Penguin","DK","HarperCollins","Roli Books","Phaidon","Random House","Westland"],"Philosophy":["Penguin Classics","Vintage","Oxford","Modern Library","Harper Perennial","Routledge","Rupa"]};

function buildRealBingPhotoUrl(oipId, uniqueKey, mirrorIdx = 1) {
  const m = ((Math.abs(mirrorIdx) % 4) + 1);
  return `https://ts${m}.mm.bing.net/th?id=OIP.${oipId}&pid=15.1&r=${encodeURIComponent(uniqueKey)}`;
}

function getAccurateProductStudioImage(product, viewIdx = 0) {
  const prodId = String((product && product.id) || "fk-item");
  const name = String((product && product.name) || "");
  const brand = String((product && product.brand) || "");
  const sub = String((product && product.subcategory) || "");
  const cat = String((product && product.category) || "Electronics");
  const vIdx = Math.max(0, Number(viewIdx) || 0);
  const uniqueKey = vIdx === 0 ? prodId : `${prodId}-v${vIdx}`;

  // 1. Exact Flagship Product Match (All 70 RAW_SEED_PRODUCTS have 3 distinct real photos)
  if (SEED_REAL_PRODUCT_PHOTOS[prodId] && SEED_REAL_PRODUCT_PHOTOS[prodId].length > 0) {
    const arr = SEED_REAL_PRODUCT_PHOTOS[prodId];
    const oip = arr[vIdx % arr.length];
    return buildRealBingPhotoUrl(oip, uniqueKey, vIdx + 1);
  }

  // 2. Generated Catalogue Items: use deterministic index from prod-gen-N so every item in a subcategory/brand gets a distinct photo
  const genMatch = prodId.match(/prod-gen-(\d+)/);
  const rawGenNum = genMatch ? parseInt(genMatch[1], 10) - 1 : -1;
  const itemSeq =
    rawGenNum >= 0
      ? Math.floor((rawGenNum % 1010) / 10) + (rawGenNum % 10) * 3
      : hashProductSeed(prodId + "::" + name);

  // If it is a smartphone / 5G mobile / gaming phone, match the exact phone brand photo pool
  if (
    (sub === "Smartphones" || sub === "5G Mobiles" || sub === "Gaming Phones") &&
    BRAND_REAL_PHONE_PHOTOS[brand] &&
    BRAND_REAL_PHONE_PHOTOS[brand].length > 0
  ) {
    const bPool = BRAND_REAL_PHONE_PHOTOS[brand];
    const oip = bPool[(itemSeq + vIdx * 3) % bPool.length];
    return buildRealBingPhotoUrl(oip, uniqueKey, (itemSeq + vIdx) % 4);
  }

  // 3. Exact Subcategory Real Product Photo Pool (All 100 subcategories)
  if (SUBCATEGORY_REAL_PRODUCT_PHOTOS[sub] && SUBCATEGORY_REAL_PRODUCT_PHOTOS[sub].length > 0) {
    const sPool = SUBCATEGORY_REAL_PRODUCT_PHOTOS[sub];
    const oip = sPool[(itemSeq + vIdx * 3) % sPool.length];
    return buildRealBingPhotoUrl(oip, uniqueKey, (itemSeq + vIdx) % 4);
  }

  // 4. Category fallback using real product photos
  const catDefaultSub = {
    Mobiles: "Smartphones",
    Electronics: "Laptops",
    Fashion: "Men's T-Shirts",
    Toys: "Building Sets",
    Home: "Cookware & Pots",
    Appliances: "Smart TVs",
    Beauty: "Face Serums",
    Grocery: "Teas & Infusions",
    Sports: "Cricket Equipment",
    Books: "Self-Help",
    Travel: "Footwear"
  }[cat] || "Smartphones";

  const cPool = SUBCATEGORY_REAL_PRODUCT_PHOTOS[catDefaultSub] || SUBCATEGORY_REAL_PRODUCT_PHOTOS["Smartphones"];
  const oip = cPool[(itemSeq + vIdx) % cPool.length];
  return buildRealBingPhotoUrl(oip, uniqueKey, (itemSeq + vIdx) % 4);
}
window.getAccurateProductStudioImage = getAccurateProductStudioImage;

function handleImageError(imgEl, category) {
  if (!imgEl) return;
  imgEl.style.backgroundColor = "#ffffff";
  imgEl.style.objectFit = "contain";
  if (imgEl.dataset.svgFallbackApplied !== "true") {
    imgEl.dataset.svgFallbackApplied = "true";
    imgEl.src = getAccurateProductStudioImage({
      id: "fallback-" + (category || "item"),
      name: imgEl.alt || category || "Flipkart Assured",
      brand: category || "Flipkart",
      category: category || "Electronics"
    });
  }
}
window.handleImageError = handleImageError;

// ================= CURATED UNIQUE FLIPKART PRODUCT CATALOGUE (36 UNIQUE ITEMS, ZERO DUPLICATES, 100% MATCHED IMAGES) =================
const RAW_SEED_PRODUCTS = [
  // --- FEATURED PRODUCTS FROM OFFICIAL FLIPKART SMARTPHONES SCREENSHOT (Screenshot 20261106-122501) ---
  {
    id: "prod-moto-g06-power",
    name: "MOTOROLA g06 power (Pantone tapestry, 64 GB)",
    brand: "MOTOROLA",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 799,
    originalPrice: 19999,
    discountPercentage: 96,
    rating: 4.1,
    ratingCount: 26800,
    ratingCountFormatted: "26.8K+",
    image: "https://ts1.mm.bing.net/th?id=OIP.syOrgP6LFiXoGOZFVZ9DCgHaJF&pid=15.1&r=prod-moto-g06-power",
    description: "64 GB ROM | 17.48 cm (6.88 inch) 120Hz Display | Segment's Largest 7000mAh Battery (Up to 3 Days Power) | Stereo Speakers with Dolby Atmos",
    highlightsList: [
      "Segment's Largest 7000mAh Battery with 3 Days Power",
      "6.88 inch 120Hz Ultra-Smooth Fluid Display",
      "Stereo Speakers with Dolby Atmos Audio",
      "Pantone Curated Premium Tapestry Finish"
    ],
    specsPills: ["64 GB Storage", "7000mAh Battery", "6.88 inch 120Hz", "Dolby Atmos"],
    bankOfferText: "₹719 with Exchange offer + more",
    section: "offers",
    stock: 45,
    isAssured: true,
    isLive: true,
    badge: "Top Discount of the Sale",
    deliverySpeed: "Get in 13 Minutes",
    warranty: "1 year warranty by MOTOROLA",
    variants: ["64 GB", "128 GB"],
    specs: { "Brand": "MOTOROLA", "Model": "g06 power", "Color": "Pantone tapestry", "Battery": "7000mAh", "Display": "6.88 inch 120Hz", "Audio": "Dolby Atmos" }
  },
  {
    id: "prod-nothing-phone-4b",
    name: "Nothing Phone (4b) (Black, 128 GB)",
    brand: "Nothing",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 849,
    originalPrice: 49999,
    discountPercentage: 98,
    rating: 4.4,
    ratingCount: 5200,
    ratingCountFormatted: "5.2K+",
    image: "https://ts1.mm.bing.net/th?id=OIP.Cmms7UK5YIyCJNHIIL3qFQAAAA&pid=15.1&r=prod-nothing-phone-4b",
    description: "128 GB ROM | 8 GB RAM | 6.7 inch Flexible AMOLED 120Hz | Glyph Interface 2.0 | 50MP Sony Dual Cameras",
    highlightsList: [
      "Iconic Glyph Interface with Customizable Light Patterns",
      "6.7 inch Flexible AMOLED 120Hz Always-On Display",
      "50MP Sony OIS Dual Studio Cameras",
      "Nothing OS 3.0 Clean Bloat-Free Experience"
    ],
    specsPills: ["8 GB RAM | 128 GB Storage", "Glyph Interface 2.0", "50MP Dual Camera"],
    bankOfferText: "₹764 with Exchange offer + more",
    section: "offers",
    stock: 30,
    isAssured: true,
    isSponsored: true,
    badge: "Special Price",
    deliverySpeed: "Get it by Tomorrow",
    warranty: "1 year warranty by Nothing",
    variants: ["128 GB", "256 GB"],
    specs: { "Brand": "Nothing", "Model": "Phone (4b)", "Color": "Black", "RAM": "8 GB", "Storage": "128 GB", "Interface": "Glyph 2.0" }
  },
  {
    id: "prod-samsung-s25-navy-snapdragon",
    name: "Samsung Galaxy S25 5G Snapdragon (Navy, 128 GB)",
    brand: "Samsung",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 899,
    originalPrice: 104999,
    discountPercentage: 99,
    rating: 4.6,
    ratingCount: 20800,
    ratingCountFormatted: "20.8K+",
    image: "https://ts1.mm.bing.net/th?id=OIP.lYIPBSmQDVlB06jMCGBFHQHaHa&pid=15.1&r=prod-samsung-s25-navy-snapdragon",
    description: "128 GB ROM | 8 GB RAM | 6.2 inch Dynamic AMOLED 2X 120Hz | Snapdragon 8 Elite Gen Mobile Platform | 50MP ProVisual AI Camera",
    highlightsList: [
      "Snapdragon 8 Elite Mobile Platform with Galaxy AI",
      "6.2 inch Dynamic AMOLED 2X Display with 2600 nits Peak",
      "50MP ProVisual Camera with AI Generative Edit",
      "Armor Aluminum Frame with IP68 Water Resistance"
    ],
    specsPills: ["8 GB RAM | 128 GB Storage", "Snapdragon 8 Elite", "Galaxy AI 50MP"],
    bankOfferText: "₹809 with Exchange offer + more",
    section: "offers",
    stock: 35,
    isAssured: true,
    isSponsored: true,
    badge: "Hot Deal",
    deliverySpeed: "Get in 13 Minutes",
    warranty: "1 year warranty by Samsung",
    variants: ["128 GB", "256 GB", "512 GB"],
    specs: { "Brand": "Samsung", "Model": "Galaxy S25 5G", "Color": "Navy", "Processor": "Snapdragon 8 Elite", "Storage": "128 GB" }
  },
  {
    id: "prod-ai-nova-2-power",
    name: "Ai+ Nova 2 Power 5G (Electric Blue, 128 GB)",
    brand: "Ai+",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 749,
    originalPrice: 24999,
    discountPercentage: 97,
    rating: 4.5,
    ratingCount: 18900,
    ratingCountFormatted: "18.9K+",
    image: "https://ts1.mm.bing.net/th?id=OIP.f2uvoWdC9iYhWupkNe7EkQHaHa&pid=15.1&r=prod-ai-nova-2-power",
    description: "128 GB ROM | 8 GB RAM | 48MP Sony IMX582 AI Camera | 7000mAh Mega Battery | 6.88 inch 120Hz Display",
    highlightsList: [
      "48MP Sony IMX582 AI Studio Camera",
      "7000mAh Battery with 45W Turbo Charging",
      "The Perfect Festive Gift Edition Box",
      "6.88 inch 120Hz Ultra-Wide Display"
    ],
    specsPills: ["48MP Sony IMX582", "7000mAh Battery", "6.88 inch 120Hz"],
    bankOfferText: "₹674 with Festive Bank offer",
    section: "offers",
    stock: 50,
    isAssured: true,
    isSponsored: true,
    badge: "Festive Gift Special",
    deliverySpeed: "Get in 13 Minutes",
    warranty: "1 year warranty by Ai+",
    variants: ["128 GB", "256 GB"],
    specs: { "Brand": "Ai+", "Model": "Nova 2 Power 5G", "Camera": "48MP Sony IMX582", "Battery": "7000mAh" }
  },
  // --- BRAND NEW IPHONE 18 SERIES (Specifically Requested) ---
  {
    id: "prod-iphone-18-pro-max",
    name: "Apple iPhone 18 Pro Max (Desert Titanium, 256 GB)",
    brand: "Apple",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 899,
    originalPrice: 159999,
    discountPercentage: 99,
    rating: 4.9,
    ratingCount: 52400,
    image: "https://ts1.mm.bing.net/th?id=OIP.y8lvSXi41shdceIkuIgb8AHaHa&pid=15.1&r=prod-iphone-18-pro-max",
    description: "256 GB ROM | 17.5 cm (6.9 inch) Super Retina XDR ProMotion 120Hz | A20 Pro Bionic Chip | 48MP Quad Fusion Camera",
    highlightsList: [
      "6.9 inch Super Retina XDR ProMotion 120Hz Always-On display",
      "Apple A20 Pro Bionic chip with next-gen Neural Engine",
      "48MP Quad Fusion camera with 5x Periscope Optical Zoom",
      "Grade 5 Desert Titanium body with Ultra-Fast USB-C 4"
    ],
    specsPills: ["256 GB Storage", "6.9 inch OLED 120Hz", "A20 Pro Chip", "48MP Quad Fusion"],
    bankOfferText: "₹809 with Bank offer",
    section: "offers",
    stock: 25,
    isAssured: true,
    badge: "New Launch",
    variants: ["256 GB", "512 GB", "1 TB"],
    specs: { "Brand": "Apple", "Model": "iPhone 18 Pro Max", "Finish": "Desert Titanium", "Storage": "256 GB", "Processor": "A20 Pro Bionic", "Display": "6.9 inch Super Retina XDR ProMotion", "Rear Camera": "48MP Quad Fusion" }
  },
  {
    id: "prod-iphone-18-blue",
    name: "Apple iPhone 18 (Alpine Blue, 128 GB)",
    brand: "Apple",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 849,
    originalPrice: 79999,
    discountPercentage: 98,
    rating: 4.8,
    ratingCount: 38900,
    image: "https://ts1.mm.bing.net/th?id=OIP.vkRdlLVA1ZFRg--b4qhAqgHaHa&pid=15.1&r=prod-iphone-18-blue",
    description: "128 GB ROM | 15.5 cm (6.1 inch) Super Retina XDR display | A19 Bionic Chip | 48MP Dual Fusion Camera with Camera Control",
    highlightsList: [
      "6.1 inch Super Retina XDR OLED display with Dynamic Island",
      "Apple A19 Bionic chip with Apple Intelligence",
      "48MP Dual Fusion Camera with 2x Telephoto optical zoom",
      "Ceramic Shield front with aerospace-grade aluminum frame"
    ],
    specsPills: ["128 GB Storage", "6.1 inch OLED", "A19 Chip", "Camera Control"],
    bankOfferText: "₹764 with Bank offer",
    section: "offers",
    stock: 40,
    isAssured: true,
    badge: "New Launch",
    variants: ["128 GB", "256 GB", "512 GB"],
    specs: { "Brand": "Apple", "Model": "iPhone 18", "Color": "Alpine Blue", "Storage": "128 GB", "Display": "6.1 inch Super Retina XDR", "Chip": "A19 Bionic", "Camera": "48MP Dual Fusion" }
  },
  {
    id: "prod-iphone-18-pro",
    name: "Apple iPhone 18 Pro (Natural Titanium, 128 GB)",
    brand: "Apple",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 879,
    originalPrice: 134999,
    discountPercentage: 99,
    rating: 4.9,
    ratingCount: 29400,
    image: "https://ts1.mm.bing.net/th?id=OIP.c2p_QkBlFaAX96dwaBd2qgHaHa&pid=15.1&r=prod-iphone-18-pro",
    description: "128 GB ROM | 16.0 cm (6.3 inch) Super Retina XDR ProMotion 120Hz | A20 Pro Chip | Titanium Design",
    highlightsList: [
      "6.3 inch Super Retina XDR ProMotion 120Hz display",
      "A20 Pro Bionic chip with pro-class GPU",
      "48MP Pro camera system with LiDAR scanner",
      "Customizable Action Button and all-day battery"
    ],
    specsPills: ["128 GB Storage", "6.3 inch 120Hz", "A20 Pro Chip", "Natural Titanium"],
    bankOfferText: "₹791 with Bank offer",
    section: "offers",
    stock: 30,
    isAssured: true,
    badge: "Trending",
    variants: ["128 GB", "256 GB", "512 GB"],
    specs: { "Brand": "Apple", "Model": "iPhone 18 Pro", "Finish": "Natural Titanium", "Storage": "128 GB", "Processor": "A20 Pro", "Camera": "48MP Triple Pro System" }
  },
  {
    id: "prod-iphone-16-teal",
    name: "Apple iPhone 16 (Teal, 128 GB)",
    brand: "Apple",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 899,
    originalPrice: 79900,
    discountPercentage: 99,
    rating: 4.7,
    ratingCount: 18400,
    image: "https://ts1.mm.bing.net/th?id=OIP.IDPieXoZUv5Y6hD7OoZFfQHaHa&pid=15.1&r=prod-iphone-16-teal",
    description: "128 GB ROM | 6.1 inch Super Retina XDR display with Dynamic Island | 48MP Dual Fusion Camera | A18 Chip with Apple Intelligence",
    highlightsList: [
      "6.1 inch Super Retina XDR OLED display with Dynamic Island",
      "Apple A18 Bionic chip with Apple Intelligence",
      "48MP Dual Fusion Camera with 2x Telephoto optical zoom",
      "Ceramic Shield front with aerospace-grade aluminum frame"
    ],
    specsPills: ["128 GB Storage", "6.1 inch OLED", "A18 Chip", "Camera Control"],
    bankOfferText: "₹799 with Bank offer",
    section: "offers",
    stock: 40,
    isAssured: true,
    badge: "In Demand",
    variants: ["128 GB", "256 GB", "512 GB"],
    specs: { "Brand": "Apple", "Model": "iPhone 16", "Color": "Teal", "Storage": "128 GB", "Display": "6.1 inch Super Retina XDR", "Chip": "A18 Bionic", "Camera": "48MP Dual Fusion" }
  },
  {
    id: "prod-iphone-17-pro-max",
    name: "Apple iPhone 17 Pro Max (Natural Titanium, 256 GB)",
    brand: "Apple",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 899,
    originalPrice: 159900,
    discountPercentage: 99,
    rating: 4.9,
    ratingCount: 42100,
    image: "https://ts1.mm.bing.net/th?id=OIP.QQ_AhWpil9Da-IVorp_uegHaJM&pid=15.1&r=prod-iphone-17-pro-max",
    description: "256 GB ROM | 6.9 inch Super Retina XDR ProMotion 120Hz | A19 Pro Bionic Chip | 48MP Quad Fusion Camera",
    highlightsList: [
      "6.9 inch Super Retina XDR ProMotion 120Hz Always-On display",
      "Apple A19 Pro Bionic chip with next-gen Neural Engine",
      "48MP Quad Fusion camera with 5x Periscope Optical Zoom",
      "Grade 5 Natural Titanium body with Ultra-Fast USB-C 4"
    ],
    specsPills: ["256 GB Storage", "6.9 inch OLED 120Hz", "A19 Pro Chip", "Natural Titanium"],
    bankOfferText: "₹799 with Bank offer",
    section: "offers",
    stock: 25,
    isAssured: true,
    badge: "In Demand",
    variants: ["256 GB", "512 GB", "1 TB"],
    specs: { "Brand": "Apple", "Model": "iPhone 17 Pro Max", "Finish": "Natural Titanium", "Storage": "256 GB", "Processor": "A19 Pro Bionic", "Display": "6.9 inch Super Retina XDR ProMotion", "Rear Camera": "48MP Quad Fusion" }
  },

  // --- SCREENSHOT FEATURED SMARTPHONES (Nova 2 Pro, Edge 60 Fusion, Reno16c, K14, Galaxy S25 Ultra, Find X9s) ---
  {
    id: "prod-samsung-s25-ultra",
    name: "Samsung Galaxy S25 Ultra 5G (Titanium Jade, 512 GB)",
    brand: "Samsung",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 899,
    originalPrice: 154999,
    discountPercentage: 99,
    rating: 4.8,
    ratingCount: 34100,
    image: "https://ts1.mm.bing.net/th?id=OIP.q2oJmNwNgrMJobw7D_67ywHaHd&pid=15.1&r=prod-samsung-s25-ultra",
    description: "12 GB RAM | 512 GB ROM | 17.27 cm (6.8 inch) Dynamic AMOLED 2X 120Hz | Snapdragon 8 Elite | Built-in S Pen",
    highlightsList: [
      "6.8 inch Quad HD+ Dynamic AMOLED 2X 120Hz display",
      "Snapdragon 8 Elite for Galaxy with Galaxy AI",
      "200MP Quad Camera with 100x Space Zoom & S Pen",
      "512 GB ROM | 5000 mAh Titanium Long-Life Battery"
    ],
    specsPills: ["12 GB RAM | 512 GB ROM", "6.8 inch 2X AMOLED", "Snapdragon 8 Elite", "200MP Camera"],
    bankOfferText: "₹809 with Bank offer",
    section: "offers",
    stock: 35,
    isAssured: true,
    badge: "Top Discount",
    variants: ["256 GB / 12 GB", "512 GB / 12 GB", "1 TB / 16 GB"],
    specs: { "Brand": "Samsung", "Model": "Galaxy S25 Ultra", "Color": "Titanium Jade", "RAM": "12 GB", "Storage": "512 GB", "Display": "6.8 inch Dynamic AMOLED 2X 120Hz", "Camera": "200MP Quad OIS" }
  },
  {
    id: "prod-ai-nova-2-pro",
    name: "Ai+ Nova 2 Pro 5G (Sky Blue, 128 GB)",
    brand: "Ai+",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 599,
    originalPrice: 21999,
    discountPercentage: 97,
    rating: 4.1,
    ratingCount: 3758,
    image: "https://ts1.mm.bing.net/th?id=OIP.WGjH5MaE5L6CqdNYFIZQdAAAAA&pid=15.1&r=prod-ai-nova-2-pro",
    description: "8 GB RAM | 128 GB ROM | Segment-Leading Dimensity 7100 5G | 48MP Sony IMX582 Rear Camera | Customizable Back Panel Lights | Android 16",
    highlightsList: [
      "Segment-Leading Dimensity 7100 5G processor",
      "48MP Sony IMX582 Rear Camera + 13MP Clear Front Camera",
      "Customisable Back Panel Lights For Call & Notification",
      "Powered by Android 16 with nxt-OS"
    ],
    specsPills: ["8 GB RAM | 128 GB ROM", "Dimensity 7100 5G", "48MP Sony Camera", "Android 16"],
    bankOfferText: "₹539 with Exchange offer",
    section: "mobiles",
    stock: 45,
    isAssured: true,
    badge: "Trending",
    variants: ["128 GB / 8 GB", "256 GB / 8 GB"],
    specs: { "Brand": "Ai+", "Model": "Nova 2 Pro 5G", "Processor": "MediaTek Dimensity 7100", "Camera": "48MP Sony IMX582", "Battery": "5000 mAh" }
  },
  {
    id: "prod-moto-edge-60",
    name: "Motorola Edge 60 Fusion 5G (PANTONE Slipstream Blue, 256 GB)",
    brand: "Motorola",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 699,
    originalPrice: 24999,
    discountPercentage: 97,
    rating: 4.4,
    ratingCount: 51058,
    image: "https://ts1.mm.bing.net/th?id=OIP.89nb6E-tBbzg7nlgY3jrkgAAAA&pid=15.1&r=prod-moto-edge-60",
    description: "12 GB RAM | 256 GB ROM | World's Most Immersive 1.5K Quad Curved Display | 50MP Sony LYT 700C OIS | Android 16",
    highlightsList: [
      "1.5K Quad Curved 144Hz True Color Display",
      "50MP Sony LYT 700C OIS primary camera",
      "Android 16 with Hello UI | IP68 Underwater Protection",
      "68W TurboPower charging with 5000 mAh battery"
    ],
    specsPills: ["12 GB RAM | 256 GB ROM", "1.5K Quad Curved", "50MP Sony LYT 700C", "IP68 Rating"],
    bankOfferText: "₹629 with Bank offer",
    section: "mobiles",
    stock: 50,
    isAssured: true,
    badge: "Top Discount",
    variants: ["128 GB / 8 GB", "256 GB / 12 GB"],
    specs: { "Brand": "Motorola", "Model": "Edge 60 Fusion", "Camera": "50MP Sony LYT 700C", "Display": "1.5K Quad Curved 144Hz" }
  },
  {
    id: "prod-oppo-reno16c-special",
    name: "OPPO Reno16c 5G (Space Silver, 256 GB)",
    brand: "OPPO",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 749,
    originalPrice: 62999,
    discountPercentage: 98,
    rating: 4.4,
    ratingCount: 18400,
    image: "https://ts1.mm.bing.net/th?id=OIP.runBdDNeOO2qA45RXUxWSwHaHa&pid=15.1&r=prod-oppo-reno16c-special",
    description: "12 GB RAM | 256 GB ROM | 50MP 3.5x Telephoto Camera | 4K Auto Straighten Video | AI Remix Collage | ColorOS 15",
    highlightsList: [
      "50MP 3.5x Telephoto Camera with AI Studio",
      "4K Auto Straighten Video Recording",
      "6.74 inch 1.5K 120Hz Curved AMOLED Display",
      "80W SUPERVOOC Flash Charge | 5500 mAh Battery"
    ],
    specsPills: ["12 GB RAM | 256 GB ROM", "50MP 3.5x Telephoto", "4K Auto Straighten", "80W Charge"],
    bankOfferText: "₹674 with NCEMI offer",
    section: "mobiles",
    stock: 40,
    isAssured: true,
    badge: "In Demand",
    variants: ["256 GB / 12 GB", "512 GB / 12 GB"],
    specs: { "Brand": "OPPO", "Model": "Reno16c 5G", "Camera": "50MP Telephoto + 50MP OIS Main", "Battery": "5500 mAh" }
  },
  {
    id: "prod-oppo-k14",
    name: "OPPO K14 5G (Icy Blue, 128 GB)",
    brand: "OPPO",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 549,
    originalPrice: 25999,
    discountPercentage: 97,
    rating: 4.4,
    ratingCount: 22100,
    image: "https://ts1.mm.bing.net/th?id=OIP.Rpa2ykus93SUhctLcV8JCgHaIf&pid=15.1&r=prod-oppo-k14",
    description: "8 GB RAM | 128 GB ROM | Segment's Best Seller | 60-Month Smooth Performance | 7000 mAh 45W Flash Charge",
    highlightsList: [
      "Segment's Best Seller 5G Smartphone",
      "60-Month Fluent & Smooth Performance Rating",
      "Massive 7000 mAh battery with 45W Flash Charge",
      "50MP AI Ultra-Clear Portrait Camera"
    ],
    specsPills: ["8 GB RAM | 128 GB ROM", "7000 mAh Battery", "60-Month Fluency", "45W Flash Charge"],
    bankOfferText: "₹494 with Bank offer",
    section: "mobiles",
    stock: 60,
    isAssured: true,
    badge: "Best Seller",
    variants: ["128 GB / 8 GB", "256 GB / 8 GB"],
    specs: { "Brand": "OPPO", "Model": "K14 5G", "Battery": "7000 mAh", "RAM": "8 GB" }
  },
  {
    id: "prod-oppo-k14x",
    name: "OPPO K14x 5G (Icy Blue, 128 GB)",
    brand: "OPPO",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 499,
    originalPrice: 18999,
    discountPercentage: 97,
    rating: 4.3,
    ratingCount: 14500,
    image: "https://ts1.mm.bing.net/th?id=OIP.r_zHkS7feC2KMmSd2r_8qwHaJN&pid=15.1&r=prod-oppo-k14x",
    description: "6 GB RAM | 128 GB ROM | 48-Month Smooth Performance | 6500 mAh Large Battery | 45W Fast Charging",
    highlightsList: [
      "48-Month Long-Term Fluency Protection",
      "6500 mAh Long-Life Battery with 45W Fast Charge",
      "6.67 inch 120Hz Ultra-Smooth Eye-Care Display",
      "Military-Grade 360° Shock Resistance"
    ],
    specsPills: ["6 GB RAM | 128 GB ROM", "6500 mAh Battery", "120Hz Eye-Care", "45W Fast Charge"],
    bankOfferText: "₹449 with Exchange offer",
    section: "mobiles",
    stock: 55,
    isAssured: true,
    badge: "Top Discount",
    variants: ["128 GB / 6 GB", "128 GB / 8 GB"],
    specs: { "Brand": "OPPO", "Model": "K14x 5G", "Battery": "6500 mAh", "Charging": "45W" }
  },
  {
    id: "prod-oppo-find-x9s",
    name: "OPPO Find X9s (Midnight Black, 256 GB)",
    brand: "OPPO",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 799,
    originalPrice: 84999,
    discountPercentage: 99,
    rating: 4.6,
    ratingCount: 9800,
    image: "https://ts1.mm.bing.net/th?id=OIP.pljq3yzHrNfUYfCkf6YZVwHaHa&pid=15.1&r=prod-oppo-find-x9s",
    description: "16 GB RAM | 256 GB ROM | Trinity Engine x MediaTek Dimensity 9500s | 50MP Triple Camera | 7025 mAh Large Battery",
    highlightsList: [
      "Trinity Engine x Dimensity 9500s Flagship Chipset",
      "50MP Triple Studio-Grade Camera System",
      "7025 mAh High-Density Battery with 100W SUPERVOOC",
      "6.82 inch 2K 120Hz Ultra-Bright AMOLED Display"
    ],
    specsPills: ["16 GB RAM | 256 GB ROM", "Dimensity 9500s", "50MP Triple Studio", "7025 mAh Battery"],
    bankOfferText: "₹719 with NCEMI offer",
    section: "mobiles",
    stock: 25,
    isAssured: true,
    badge: "Flagship",
    variants: ["256 GB / 16 GB", "512 GB / 16 GB"],
    specs: { "Brand": "OPPO", "Model": "Find X9s", "RAM": "16 GB", "Battery": "7025 mAh" }
  },
  // --- FEATURED PRODUCTS FROM OFFICIAL FLIPKART HOME SCREENSHOT (Screenshot 3 / 0e59d3a9) ---
  {
    id: "prod-boat-rockerz-255-pro",
    name: "boAt Rockerz 255 Pro+, 60H Battery Wireless Neckband (Teal Green)",
    brand: "boAt",
    category: "Electronics",
    subcategory: "Audio",
    price: 899,
    originalPrice: 3990,
    discountPercentage: 77,
    rating: 4.2,
    ratingCount: 691699,
    ratingCountFormatted: "6.9L+",
    image: "https://ts1.mm.bing.net/th?id=OIP._o-qDpyrlLFwxt5rNwxG_AHaHa&pid=15.1&r=prod-boat-rockerz-255-pro",
    description: "60 Hours Non-Stop Playback | ASAP Charge (10 Mins = 10 Hours) | ENx Technology for Crystal Clear Calls | IPX7 Water & Sweat Resistance",
    highlightsList: [
      "60 Hours Mammoth Playback with Beast Mode 40ms Low Latency",
      "ASAP Charge: 10 mins charge = 10 hours playtime",
      "ENx Environmental Noise Cancellation Technology",
      "Signature boAt Super Extra Bass with 10mm Drivers"
    ],
    specsPills: ["60H Battery", "ASAP Fast Charge", "ENx Noise Cancelling", "IPX7 Waterproof"],
    bankOfferText: "₹749 with Bank offer",
    section: "offers",
    stock: 120,
    isAssured: true,
    badge: "In Demand",
    deliverySpeed: "Get it by Tomorrow",
    warranty: "1 year boAt official warranty",
    variants: ["Teal Green", "Active Black", "Navy Blue"],
    specs: { "Brand": "boAt", "Model": "Rockerz 255 Pro+", "Playtime": "60 Hours", "Bluetooth": "v5.2", "Waterproof": "IPX7" }
  },
  {
    id: "prod-realme-techlife-tv43",
    name: "realme TechLife 109 cm (43 inch) Ultra HD (4K) LED Smart Google TV",
    brand: "realme",
    category: "Appliances",
    subcategory: "Televisions",
    price: 899,
    originalPrice: 44999,
    discountPercentage: 98,
    rating: 4.3,
    ratingCount: 873,
    ratingCountFormatted: "873",
    image: "https://ts1.mm.bing.net/th?id=OIP.srlnLVbyO16RptZDe5Z3wwAAAA&pid=15.1&r=prod-realme-techlife-tv43",
    description: "109 cm (43 inch) 4K Ultra HD (3840 x 2160) | Bezel-Less Ultra Fluid Screen | 24W Stereo Speakers with Dolby Audio | Hands-Free Google Assistant Voice Control",
    highlightsList: [
      "4K Ultra HD Display with Chroma Boost Picture Engine",
      "24W Quad Stereo Speakers with Dolby Atmos Sound",
      "Google TV with Netflix, Prime Video, Disney+ Hotstar & YouTube",
      "Quad-Core 64-bit Processor with 2 GB RAM + 16 GB Storage"
    ],
    specsPills: ["43 inch 4K UHD", "Dolby Audio 24W", "Google TV OS", "Bezel-Less Design"],
    bankOfferText: "₹749 with Bank offer",
    section: "appliances",
    stock: 35,
    isAssured: true,
    badge: "In Demand",
    deliverySpeed: "Free 2-Day Delivery",
    warranty: "2 years comprehensive brand warranty",
    variants: ["43 inch (109 cm)", "50 inch (127 cm)", "55 inch (140 cm)"],
    specs: { "Brand": "realme", "Screen Size": "43 inch", "Resolution": "3840 x 2160 (4K)", "Operating System": "Google TV", "Sound Output": "24W" }
  },
  {
    id: "prod-itel-a300c",
    name: "itel A300C (SILVER MIST, 64 GB)",
    brand: "itel",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 699,
    originalPrice: 15999,
    discountPercentage: 96,
    rating: 4.1,
    ratingCount: 3420,
    ratingCountFormatted: "3.4K+",
    image: "https://ts1.mm.bing.net/th?id=OIP.CZpNZzJ07dtbljohysMtaAHaHa&pid=15.1&r=prod-itel-a300c",
    description: "6000 mAh Powerful Battery | 18W Fast Charger Included | 64 GB ROM + 4 GB RAM | 6.6 inch HD+ Waterdrop Display | Smart Fingerprint + Face Unlock",
    highlightsList: [
      "Segment Leading 6000 mAh Massive Battery with 3-Day Standby",
      "18W Fast Type-C Charger Inside the Box",
      "6.6 inch HD+ IPS Waterdrop Sunlight Display",
      "Dual AI Security: Fingerprint Sensor + Face Unlock"
    ],
    specsPills: ["6000 mAh Battery", "18W Fast Charger", "64 GB ROM", "6.6 inch HD+"],
    bankOfferText: "₹599 with Bank offer",
    section: "mobiles",
    stock: 80,
    isAssured: false,
    badge: "Hot Deal",
    deliverySpeed: "Get it by Tomorrow",
    warranty: "100-Day Free Screen Replacement + 1 Year Warranty",
    variants: ["SILVER MIST", "DEEP OCEAN BLUE"],
    specs: { "Brand": "itel", "Model": "A300C", "Battery": "6000 mAh", "RAM": "4 GB", "Storage": "64 GB", "Color": "Silver Mist" }
  },
  {
    id: "prod-caul-a22-pro",
    name: "CAUL A22 PRO 5G (Champagne Gold, 64 GB)",
    brand: "CAUL",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 399,
    originalPrice: 13999,
    discountPercentage: 97,
    rating: 4.2,
    ratingCount: 8400,
    image: "https://ts1.mm.bing.net/th?id=OIP.yI9siMAdnByvMtJ_RSk9qAHaHb&pid=15.1&r=prod-caul-a22-pro",
    description: "4 GB RAM | 64 GB ROM | 6.5 inch HD+ IPS Display | 5000 mAh All-Day Battery | Dual 4G VoLTE",
    highlightsList: [
      "6.5 inch HD+ Vivid Display with 90Hz Refresh",
      "Octa-Core High-Efficiency Processor",
      "5000 mAh Battery with Type-C Quick Charge",
      "Face Unlock + Side-Mounted Fingerprint"
    ],
    specsPills: ["4 GB RAM | 64 GB ROM", "6.5 inch 90Hz", "5000 mAh Battery", "Face Unlock"],
    bankOfferText: "₹359 with Bank offer",
    section: "mobiles",
    stock: 50,
    isAssured: false,
    badge: "Budget King",
    variants: ["64 GB", "128 GB"],
    specs: { "Brand": "CAUL", "Model": "A22 PRO", "RAM": "4 GB", "Storage": "64 GB" }
  },

  // --- SCREENSHOT FEATURED TABLETS (Screenshot 1 & 2) ---
  {
    id: "prod-oppo-pad-mini",
    name: "OPPO PAD Mini 8 GB RAM 256 GB ROM 8.8 inch with Wi-Fi Only Gaming 5th Gen (Purple)",
    brand: "OPPO",
    category: "Electronics",
    subcategory: "Tablets",
    price: 799,
    originalPrice: 94999,
    discountPercentage: 99,
    rating: 4.7,
    ratingCount: 12400,
    image: "https://ts1.mm.bing.net/th?id=OIP.2sqsbvla8VVdgImbOTUMtAHaHa&pid=15.1&r=prod-oppo-pad-mini",
    description: "8 GB RAM | 256 GB ROM | 8.8 inch 2K 144Hz Gaming Display | MediaTek Dimensity 9400 | 8000 mAh Ultra Battery",
    highlightsList: [
      "8.8 inch 2K 144Hz Ultra-Crisp Gaming Display",
      "MediaTek Dimensity 9400 with Ray Tracing",
      "8000 mAh battery with 67W SUPERVOOC charging",
      "Quad Stereo Speakers with Dolby Atmos"
    ],
    specsPills: ["8 GB RAM | 256 GB Storage", "8.8 inch 2K Display", "8000 mAh Battery", "Wi-Fi Only"],
    bankOfferText: "₹719 at ₹149/m No Cost EMI",
    section: "electronics",
    stock: 20,
    isAssured: true,
    badge: "Only few left",
    variants: ["128 GB", "256 GB"],
    specs: { "Brand": "OPPO", "Model": "PAD Mini 5th Gen", "RAM": "8 GB", "Storage": "256 GB", "Display": "8.8 inch 2K 144Hz" }
  },
  {
    id: "prod-oppo-pad-se",
    name: "OPPO Pad SE with SUPERVOOC Charger 4 GB RAM 128 GB ROM 10.95 inch with Wi-Fi (Green)",
    brand: "OPPO",
    category: "Electronics",
    subcategory: "Tablets",
    price: 649,
    originalPrice: 32999,
    discountPercentage: 98,
    rating: 4.5,
    ratingCount: 5120,
    image: "https://ts1.mm.bing.net/th?id=OIP.HGTwRoIhy_yuDoZZJN45XAHaHa&pid=15.1&r=prod-oppo-pad-se",
    description: "4.0 GB RAM | 128 GB Storage | 10.95 inch WUXGA+ Eye-Care Display | 9340 mAh Battery | Dolby Atmos",
    highlightsList: [
      "10.95 inch WUXGA+ 90Hz Eye-Care Display",
      "9340 mAh massive battery with 33W SUPERVOOC",
      "Quad speakers with Omnidirectional Sound Field",
      "Slim 7.1mm metallic unibody design"
    ],
    specsPills: ["4.0 GB RAM | 128 GB Storage", "10.95 inch WUXGA+", "9340 mAh Battery", "Wi-Fi Only"],
    bankOfferText: "₹584 with Bank offer",
    section: "electronics",
    stock: 35,
    isAssured: true,
    badge: "Top Discount",
    variants: ["128 GB / 4 GB"],
    specs: { "Brand": "OPPO", "Model": "Pad SE", "Display": "10.95 inch WUXGA+", "Battery": "9340 mAh" }
  },
  {
    id: "prod-oppo-pad-5",
    name: "OPPO Pad 5 8 GB RAM 256 GB ROM 12.0 inch with Wi-Fi+5G Gaming MediaTek Dimensity (Space Grey)",
    brand: "OPPO",
    category: "Electronics",
    subcategory: "Tablets",
    price: 849,
    originalPrice: 34999,
    discountPercentage: 97,
    rating: 4.6,
    ratingCount: 238,
    image: "https://ts1.mm.bing.net/th?id=OIP.m2CKh9BTLhcbFx36hGdoVwHaHa&pid=15.1&r=prod-oppo-pad-5",
    description: "8 GB RAM | 256 GB Storage | 12.0 inch 2.8K 144Hz Pro Display | 10050 mAh Super Battery | 5G Calling",
    highlightsList: [
      "12.0 inch 2.8K 144Hz Cinema-Grade Display",
      "MediaTek Dimensity 8350 Flagship 5G Chipset",
      "10050 mAh Ultra-Large Battery with 67W Flash Charge",
      "Full 5G Cellular Calling & Stylus Pen Support"
    ],
    specsPills: ["8 GB RAM | 256 GB Storage", "12.0 inch HD Display", "10050 mAh Battery", "Wi-Fi+5G"],
    bankOfferText: "₹764 at ₹149/m No Cost EMI",
    section: "electronics",
    stock: 18,
    isAssured: true,
    badge: "In Demand",
    variants: ["256 GB / 8 GB"],
    specs: { "Brand": "OPPO", "Model": "Pad 5 5G", "Display": "12.0 inch 2.8K", "Battery": "10050 mAh" }
  },
  {
    id: "prod-lenovo-tab-plus",
    name: "Lenovo Idea Tab Plus 12.1 inch 2.5K AI Powered MediaTek Dimensity Tablet (Luna Grey)",
    brand: "Lenovo",
    category: "Electronics",
    subcategory: "Tablets",
    price: 749,
    originalPrice: 23999,
    discountPercentage: 96,
    rating: 4.6,
    ratingCount: 8900,
    image: "https://ts1.mm.bing.net/th?id=OIP.kYOf4PbIXcMggejKp-h1UwHaHa&pid=15.1&r=prod-lenovo-tab-plus",
    description: "8 GB RAM | 128 GB Storage | 12.1 inch 2.5K 90Hz Display | Octa JBL Hi-Fi Speakers | 8600 mAh Battery",
    highlightsList: [
      "12.1 inch 2.5K 90Hz PureSight Eye Comfort Display",
      "Built-in 8-speaker JBL Sound System with 26W output",
      "Integrated multi-angle kickstand for movies & calls",
      "8600 mAh Battery with 45W Rapid Charge"
    ],
    specsPills: ["8 GB RAM | 128 GB Storage", "12.1 inch 2.5K", "8 JBL Speakers", "8600 mAh"],
    bankOfferText: "₹674 with Bank offer",
    section: "electronics",
    stock: 30,
    isAssured: true,
    badge: "Audio King",
    variants: ["128 GB / 8 GB"],
    specs: { "Brand": "Lenovo", "Model": "Idea Tab Plus", "Display": "12.1 inch 2.5K", "Speakers": "8 JBL Speakers" }
  },

  // --- SCREENSHOT FEATURED EVERYDAY LIVING & FASHION (Screenshot 2 & 3) ---
  {
    id: "prod-aristocrat-trolley",
    name: "Aristocrat & VIP Curio Polypropylene 68 cm 8-Wheel Hard Trolley Suitcase (Blush Pink)",
    brand: "Aristocrat",
    category: "Travel",
    subcategory: "Luggage",
    price: 799,
    originalPrice: 7499,
    discountPercentage: 89,
    rating: 4.5,
    ratingCount: 16400,
    image: "https://ts1.mm.bing.net/th?id=OIP.osj1YaHFHZUuHEI5WeXbSgHaJ4&pid=15.1&r=prod-aristocrat-trolley",
    description: "Scratch-Resistant Polypropylene Wave Shell | Recessed TSA Number Lock | 360° Smooth Silent Spinner Wheels",
    highlightsList: [
      "100% Virgin Polypropylene scratch-resistant shell",
      "360° dual smooth spinner wheels for effortless navigation",
      "Recessed TSA approved combination lock",
      "Spacious interior with divider panel and compression straps"
    ],
    specsPills: ["68 cm Medium Check-in", "TSA Number Lock", "360° 8-Wheeler", "Scratch-Resistant"],
    bankOfferText: "From ₹719 with Bank offer",
    section: "travel",
    stock: 25,
    isAssured: true,
    badge: "Best Seller",
    variants: ["Blush Pink", "Ocean Navy"],
    specs: { "Brand": "Aristocrat", "Model": "Curio Series", "Size": "68 cm" }
  },
  {
    id: "prod-food-super-saver",
    name: "Tata Tea Premium 1kg & Kellogg's Muesli 750g Super Saver Food Combo Pack",
    brand: "Tata Consumer",
    category: "Grocery",
    subcategory: "Food",
    price: 249,
    originalPrice: 899,
    discountPercentage: 72,
    rating: 4.6,
    ratingCount: 38200,
    image: "https://ts1.mm.bing.net/th?id=OIP.PkJ-HDZFhSwVwNtLpwHbpgHaHa&pid=15.1&r=prod-food-super-saver",
    description: "Tata Tea Premium Desh Ki Chai 1kg + Kellogg's 12-in-1 Power Breakfast Muesli 750g Super Saver Pack",
    highlightsList: [
      "Tata Tea Premium blended with fine tea leaves and rich aroma",
      "Kellogg's Muesli packed with 12 grains, nuts, and dried fruits",
      "100% natural, hygienic festive family combo pack",
      "Free doorstep delivery with Flipkart Minutes"
    ],
    specsPills: ["Tata Tea 1kg", "Kellogg's 750g", "Super Saver Pack", "12-in-1 Nuts & Grain"],
    bankOfferText: "Min. 30% Off",
    section: "grocery",
    stock: 120,
    isAssured: true,
    badge: "Food Bestseller",
    variants: ["1.75 kg Combo"],
    specs: { "Brand": "Tata & Kellogg's", "Type": "Breakfast & Tea Combo" }
  },
  {
    id: "prod-plant-stand-3tier",
    name: "Heavy Duty Wrought Iron 3-Tier Indoor & Balcony Decorative Plant Stand (Black)",
    brand: "Plantopia",
    category: "Home",
    subcategory: "Decor",
    price: 199,
    originalPrice: 1299,
    discountPercentage: 85,
    rating: 4.4,
    ratingCount: 19400,
    image: "https://ts1.mm.bing.net/th?id=OIP.ZE6Y08hSpoNT0ij8rjcDvQHaIA&pid=15.1&r=prod-plant-stand-3tier",
    description: "Rust-Resistant Powder Coated Wrought Iron | 3-Tier Multi-Level Curved Design | Holds up to 60 kg",
    highlightsList: [
      "Sturdy heavy-duty rust-proof iron construction",
      "Curved artistic 3-step tiers for garden pots & planters",
      "Anti-scratch rubber feet pads protect indoor marble floors",
      "Tool-free assembly in under 5 minutes"
    ],
    specsPills: ["3-Tier Tiered Design", "Rust-Proof Iron", "60 kg Load Capacity", "Floor Friendly"],
    bankOfferText: "From ₹179 with Bank offer",
    section: "home",
    stock: 90,
    isAssured: true,
    badge: "Diwali Special",
    variants: ["Classic Black", "Royal White"],
    specs: { "Brand": "Plantopia", "Material": "Wrought Iron", "Tiers": "3" }
  },
  {
    id: "prod-acer-aspire-laptop",
    name: "Acer Aspire 5 Intel Core i5 13th Gen (16 GB/512 GB SSD/Win 11, Steel Gray)",
    brand: "Acer",
    category: "Electronics",
    subcategory: "Laptops",
    price: 849,
    originalPrice: 59999,
    discountPercentage: 98,
    rating: 4.5,
    ratingCount: 11913,
    image: "https://ts1.mm.bing.net/th?id=OIP.fQdhx_UZS8ohLJisos57MQHaHa&pid=15.1&r=prod-acer-aspire-laptop",
    description: "15.6 inch Full HD ComfyView IPS | Intel Core i5 1335U | Intel Iris Xe | Backlit Keyboard | Wi-Fi 6E",
    highlightsList: [
      "15.6 inch Full HD Slim-Bezel IPS display",
      "Intel Core i5-1335U 10-core high-speed processor",
      "16 GB Dual-Channel RAM | 512 GB PCIe Gen4 SSD",
      "Thunderbolt 4 port with rapid charging"
    ],
    specsPills: ["16 GB RAM | 512 GB SSD", "Intel Core i5 13th Gen", "FHD IPS Display", "Thunderbolt 4"],
    bankOfferText: "From ₹149/M No Cost EMI",
    section: "electronics",
    stock: 45,
    isAssured: true,
    badge: "Festive Pick",
    variants: ["16 GB / 512 GB"],
    specs: { "Brand": "Acer", "Model": "Aspire 5", "RAM": "16 GB", "Storage": "512 GB" }
  },
  {
    id: "prod-clubics-aeropods",
    name: "Clubics DX21 AeroPods Neo – Wireless Earbuds with Environmental Noise Cancellation (White)",
    brand: "Clubics",
    category: "Electronics",
    subcategory: "True Wireless",
    price: 299,
    originalPrice: 2499,
    discountPercentage: 88,
    rating: 4.3,
    ratingCount: 9400,
    image: "https://ts1.mm.bing.net/th?id=OIP.Zdn2-_eGyNKu4fc_rPtb8wHaHg&pid=15.1&r=prod-clubics-aeropods",
    description: "ENC Quad-Mic Noise Cancellation | 36 Hours Total Battery | 13mm Bass Boost Drivers | IPX5 Sweatproof",
    highlightsList: [
      "Quad-Mic AI Environmental Noise Cancellation",
      "36 Hours long playback with compact fast-charging case",
      "Ultra-low 45ms latency for mobile gaming",
      "Instant Auto-Pair Bluetooth 5.3"
    ],
    specsPills: ["36 Hr Playback", "Quad-Mic ENC", "13mm Bass", "Bluetooth 5.3"],
    bankOfferText: "₹269 with Bank offer",
    section: "electronics",
    stock: 80,
    isAssured: true,
    badge: "In Demand",
    variants: ["White", "Midnight Black"],
    specs: { "Brand": "Clubics", "Model": "DX21 AeroPods Neo", "Battery": "36 Hours" }
  },
  {
    id: "prod-tharss-tshirt",
    name: "THARSS Men Printed Round Neck Cotton T-Shirt (Oversized White)",
    brand: "THARSS",
    category: "Fashion",
    subcategory: "Topwear",
    price: 220,
    originalPrice: 999,
    discountPercentage: 78,
    rating: 4.4,
    ratingCount: 18900,
    image: "https://ts1.mm.bing.net/th?id=OIP.hVlBUsz0aKqywILIyXv55wHaHa&pid=15.1&r=prod-tharss-tshirt",
    description: "100% Bio-Washed Combed Cotton | Trendy Smiley Chest Print | Drop-Shoulder Relaxed Fit",
    highlightsList: [
      "100% premium bio-washed breathable combed cotton",
      "Trendy minimal aesthetic smiley print on chest",
      "Drop-shoulder streetwear relaxed aesthetic fit",
      "Pre-shrunk fabric ensures no color bleeding"
    ],
    specsPills: ["100% Bio Cotton", "Oversized Fit", "Drop Shoulder", "Breathable"],
    bankOfferText: "₹198 with Bank offer",
    section: "fashion",
    stock: 100,
    isAssured: true,
    badge: "In Demand",
    variants: ["S", "M", "L", "XL"],
    specs: { "Brand": "THARSS", "Fit": "Oversized", "Material": "100% Cotton" }
  },

  // --- EXISTING FLAGSHIPS & SMARTPHONES ---
  {
    id: "prod-ip15-blue",
    name: "Apple iPhone 15 Pro (Natural Titanium, 128 GB)",
    brand: "Apple",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 869,
    originalPrice: 119999,
    discountPercentage: 24,
    rating: 4.8,
    ratingCount: 42850,
    image: "https://ts1.mm.bing.net/th?id=OIP.vkeqpIegrRzkC_GYkdzoswHaFI&pid=15.1&r=prod-ip15-blue",
    description: "128 GB ROM | 15.49 cm (6.1 inch) Super Retina XDR display | 48MP Main Camera | A17 Pro chip",
    highlightsList: [
      "6.1 inch Super Retina XDR ProMotion 120Hz display",
      "A17 Pro chip with 6-core GPU",
      "48MP Main Camera with 3x Telephoto",
      "128 GB ROM | Titanium Design with USB-C"
    ],
    section: "offers",
    stock: 45,
    isAssured: true,
    variants: ["128 GB", "256 GB", "512 GB"],
    specs: { "Brand": "Apple", "Model": "iPhone 15 Pro", "Finish": "Natural Titanium", "Storage": "128 GB", "Display": "6.1 inch Super Retina XDR", "Processor": "A17 Pro chip", "Rear Camera": "48MP Main + 12MP Ultra Wide + 12MP Telephoto" }
  },
  {
    id: "prod-iphone-17-air",
    name: "Apple iPhone 16 (Ultramarine, 128 GB)",
    brand: "Apple",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 849,
    originalPrice: 89900,
    discountPercentage: 99,
    rating: 4.8,
    ratingCount: 34900,
    image: "https://ts1.mm.bing.net/th?id=OIP.yj7QzULfyqVsNG6rulMYrQHaJE&pid=15.1&r=prod-iphone-17-air",
    description: "128 GB ROM | 15.5 cm Super Retina XDR display | 48MP Fusion Camera | Camera Control | A18 Chip",
    highlightsList: [
      "6.1 inch Super Retina XDR display",
      "A18 Bionic chip with Apple Intelligence",
      "48MP Fusion Camera with 2x Telephoto",
      "128 GB ROM | All-Day Battery Life"
    ],
    section: "offers",
    stock: 30,
    isAssured: true,
    variants: ["128 GB", "256 GB", "512 GB"],
    specs: { "Brand": "Apple", "Model": "iPhone 16", "Finish": "Ultramarine", "Storage": "128 GB", "Display": "6.1 inch Super Retina XDR", "Chip": "A18 chip", "Camera": "48MP Fusion Camera" }
  },
  {
    id: "prod-s23",
    name: "Samsung Galaxy S24 Ultra (Titanium Gray, 256 GB)",
    brand: "Samsung",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 899,
    originalPrice: 134999,
    discountPercentage: 99,
    rating: 4.8,
    ratingCount: 29400,
    image: "https://ts1.mm.bing.net/th?id=OIP.we0h6XUm67ZKsK2nHuGk8gHaHa&pid=15.1&r=prod-s23",
    description: "12 GB RAM | 256 GB ROM | 17.27 cm (6.8 inch) Quad HD+ Dynamic AMOLED 2X | 200MP Quad Telephoto Camera",
    highlightsList: [
      "6.8 inch Dynamic AMOLED 2X 120Hz display",
      "Snapdragon 8 Gen 3 for Galaxy processor",
      "200MP + 50MP Quad Camera with Built-in S Pen",
      "256 GB ROM | 5000 mAh Titanium Battery"
    ],
    section: "offers",
    stock: 38,
    isAssured: true,
    variants: ["256 GB / 12 GB", "512 GB / 12 GB", "1 TB / 12 GB"],
    specs: { "Brand": "Samsung", "Model": "Galaxy S24 Ultra", "Color": "Titanium Gray", "RAM": "12 GB", "Storage": "256 GB", "Display": "6.8 inch Dynamic AMOLED 2X 120Hz", "Camera": "200MP Main + 50MP Periscope Telephoto" }
  },
  {
    id: "prod-oneplus-12",
    name: "OnePlus 12 (Flowy Emerald, 256 GB)",
    brand: "OnePlus",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 849,
    originalPrice: 64999,
    discountPercentage: 99,
    rating: 4.7,
    ratingCount: 21900,
    image: "https://ts1.mm.bing.net/th?id=OIP.k6McGVPeQzNJ59RGEdg0iAHaIs&pid=15.1&r=prod-oneplus-12",
    description: "12 GB RAM | 256 GB ROM | 6.82 inch 2K 120Hz ProXDR Display | 4th Gen Hasselblad Camera | Snapdragon 8 Gen 3",
    highlightsList: [
      "6.82 inch 2K 120Hz ProXDR Display",
      "Snapdragon 8 Gen 3 flagship processor",
      "50MP Sony LYT-808 with 64MP Periscope Zoom",
      "5400 mAh Battery with 100W SUPERVOOC"
    ],
    section: "mobiles",
    stock: 35,
    isAssured: true,
    variants: ["256 GB / 12 GB", "512 GB / 16 GB"],
    specs: { "Brand": "OnePlus", "Model": "OnePlus 12", "Color": "Flowy Emerald", "RAM": "12 GB", "Storage": "256 GB", "Camera": "50MP Sony LYT-808 + 64MP Periscope", "Battery": "5400 mAh 100W" }
  },
  {
    id: "prod-nothing-phone-2",
    name: "Nothing Phone (2) (Dark Grey, 256 GB)",
    brand: "Nothing",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 799,
    originalPrice: 49999,
    discountPercentage: 98,
    rating: 4.6,
    ratingCount: 16800,
    image: "https://ts1.mm.bing.net/th?id=OIP.0CQOVSjAKwcvnwCMh_UW8wHaIw&pid=15.1&r=prod-nothing-phone-2",
    description: "12 GB RAM | 256 GB ROM | Glyph Interface 2.0 | Snapdragon 8+ Gen 1 | 50MP Sony IMX890 Dual Camera",
    highlightsList: [
      "6.7 inch LTPO OLED 120Hz display",
      "Customizable Glyph Interface lighting with timer",
      "50MP Sony IMX890 OIS Dual Main Camera",
      "4700 mAh Battery with 45W fast charge"
    ],
    section: "mobiles",
    stock: 28,
    isAssured: false,
    variants: ["128 GB / 8 GB", "256 GB / 12 GB"],
    specs: { "Brand": "Nothing", "Model": "Phone (2)", "Color": "Dark Grey", "RAM": "12 GB", "Storage": "256 GB", "Display": "6.7 inch LTPO OLED", "Interface": "Glyph Interface 2.0" }
  },
  {
    id: "prod-s25-fe-mint",
    name: "Samsung Galaxy S23 FE (Mint, 128 GB)",
    brand: "Samsung",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 749,
    originalPrice: 69999,
    discountPercentage: 99,
    rating: 4.6,
    ratingCount: 18650,
    image: "https://ts1.mm.bing.net/th?id=OIP.ZHZEKX5OXPL-Sk7B0lkFBgAAAA&pid=15.1&r=prod-s25-fe-mint",
    description: "8 GB RAM | 128 GB ROM | 16.26 cm (6.4 inch) Dynamic AMOLED 2X 120Hz | 50MP OIS Pro-Grade Camera",
    highlightsList: [
      "6.4 inch Dynamic AMOLED 2X 120Hz display",
      "Galaxy AI with Circle to Search",
      "50MP OIS Main Camera with Nightography",
      "128 GB ROM | IP68 Water & Dust Resistant"
    ],
    section: "offers",
    stock: 42,
    isAssured: true,
    variants: ["128 GB / 8 GB", "256 GB / 8 GB"],
    specs: { "Brand": "Samsung", "Model": "Galaxy S23 FE", "Color": "Mint", "RAM": "8 GB", "Storage": "128 GB", "Display": "6.4 inch Dynamic AMOLED 2X", "Camera": "50MP OIS Triple Camera" }
  },
  {
    id: "prod-oppo-reno16c",
    name: "OPPO Reno12 Pro 5G (Space Silver, 256 GB)",
    brand: "OPPO",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 699,
    originalPrice: 49999,
    discountPercentage: 99,
    rating: 4.5,
    ratingCount: 11280,
    image: "https://ts1.mm.bing.net/th?id=OIP.ZPcf_WsbbFhszQxgGTcZEAHaGM&pid=15.1&r=prod-oppo-reno16c",
    description: "12 GB RAM | 256 GB ROM | 50MP Telephoto Portrait Camera | 80W SUPERVOOC Flash Charge",
    section: "mobiles",
    stock: 34,
    isAssured: true,
    variants: ["256 GB / 12 GB", "512 GB / 12 GB"],
    specs: { "Brand": "OPPO", "Model": "Reno12 Pro 5G", "Camera": "50MP Telephoto + 50MP OIS Main", "Battery": "5000 mAh 80W SUPERVOOC" }
  },
  {
    id: "prod-vivo-s2fe",
    name: "vivo V40 Pro 5G (Ganges Emerald, 256 GB)",
    brand: "vivo",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 799,
    originalPrice: 54999,
    discountPercentage: 99,
    rating: 4.6,
    ratingCount: 14890,
    image: "https://ts1.mm.bing.net/th?id=OIP.XeKlBVXoGAsMLT164p05sAHaQH&pid=15.1&r=prod-vivo-s2fe",
    description: "12 GB RAM | 256 GB ROM | ZEISS 50MP OIS Triple Camera | 5500 mAh Ultra-Slim Battery",
    section: "mobiles",
    stock: 29,
    isAssured: false,
    variants: ["256 GB / 8 GB", "256 GB / 12 GB"],
    specs: { "Brand": "vivo", "Model": "V40 Pro 5G", "Camera": "50MP ZEISS OIS", "Display": "6.78 inch 1.5K Curved AMOLED" }
  },
  {
    id: "prod-px9p",
    name: "Google Pixel 8a 5G (Obsidian Black, 128 GB)",
    brand: "Google",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 849,
    originalPrice: 49999,
    discountPercentage: 98,
    rating: 4.6,
    ratingCount: 9840,
    image: "https://ts1.mm.bing.net/th?id=OIP.PAKR0UmtjBjtsk3fGhtmzgHaHa&pid=15.1&r=prod-px9p",
    description: "8 GB RAM | 128 GB ROM | Google Tensor G3 | 64MP Main + 13MP Ultrawide AI Camera",
    section: "mobiles",
    stock: 22,
    isAssured: false,
    variants: ["128 GB", "256 GB"],
    specs: { "Brand": "Google", "Model": "Pixel 8a 5G", "Processor": "Google Tensor G3", "Display": "6.1 inch Actua OLED 120Hz" }
  },
  {
    id: "prod-moto-edge70",
    name: "Motorola Edge 50 Fusion 5G (Marshmallow Blue, 256 GB)",
    brand: "Motorola",
    category: "Mobiles",
    subcategory: "Smartphones",
    price: 749,
    originalPrice: 24999,
    discountPercentage: 97,
    rating: 4.5,
    ratingCount: 31200,
    image: "https://ts1.mm.bing.net/th?id=OIP.P_MKL6ALUHck6_tr8DZQZwHaHa&pid=15.1&r=prod-moto-edge70",
    description: "12 GB RAM | 256 GB ROM | 50MP Sony LYTIA 700C OIS Camera | 144Hz 3D Curved pOLED Display",
    section: "mobiles",
    stock: 42,
    isAssured: true,
    variants: ["128 GB / 8 GB", "256 GB / 12 GB"],
    specs: { "Brand": "Motorola", "Model": "Edge 50 Fusion", "Camera": "50MP Sony LYTIA 700C", "Protection": "IP68 Underwater Protection" }
  },

  // --- ELECTRONICS & GAMING (9 Unique Items, 9 Distinct Product Images) ---
  {
    id: "prod-boat550",
    name: "boAt Rockerz 550 Over-Ear Wireless Bluetooth Headphones (Black)",
    brand: "boAt",
    category: "Electronics",
    subcategory: "Headphones",
    price: 699,
    originalPrice: 1199,
    discountPercentage: 42,
    rating: 4.3,
    ratingCount: 88200,
    image: "https://ts1.mm.bing.net/th?id=OIP.HuvLEfz_XZXC_OH5vvocBAHaHa&pid=15.1&r=prod-boat550",
    description: "50mm Dynamic Drivers | Up to 20 Hours Playback | Physical Noise Isolation | Ergonomic Cushions",
    section: "offers",
    stock: 90,
    isAssured: true,
    variants: ["Black Symphony", "Maroon Maverick"],
    specs: { "Brand": "boAt", "Model": "Rockerz 550", "Driver Size": "50 mm", "Playback": "20 Hours" }
  },
  {
    id: "prod-sonych520",
    name: "Sony WH-CH520 Wireless Bluetooth On-Ear Headset with Mic (Taupe)",
    brand: "Sony",
    category: "Electronics",
    subcategory: "Headphones",
    price: 699,
    originalPrice: 3990,
    discountPercentage: 82,
    rating: 4.5,
    ratingCount: 38200,
    image: "https://ts1.mm.bing.net/th?id=OIP.f5KkkAGN5Sjf10cIm9jaoQHaHa&pid=15.1&r=prod-sonych520",
    description: "Up to 50 Hours Battery Life | DSEE Upscaling | Multipoint Bluetooth Connection | Fast Pair",
    section: "electronics",
    stock: 55,
    isAssured: false,
    variants: ["Taupe Beige", "Black", "Blue"],
    specs: { "Brand": "Sony", "Model": "WH-CH520", "Battery Life": "Up to 50 Hours", "Weight": "147g" }
  },
  {
    id: "prod-macm3",
    name: "Apple MacBook Air M3 (16 GB/512 GB SSD/macOS Sequoia, Space Grey)",
    brand: "Apple",
    category: "Electronics",
    subcategory: "Laptops",
    price: 899,
    originalPrice: 114900,
    discountPercentage: 99,
    rating: 4.8,
    ratingCount: 14200,
    image: "https://ts1.mm.bing.net/th?id=OIP.8Ihs-yZsbChSdffmyyLDgwHaGy&pid=15.1&r=prod-macm3",
    description: "13.6 inch Liquid Retina Display | Apple M3 8-Core Chip | MagSafe 3 | 18 Hours Battery",
    highlightsList: [
      "13.6 inch Liquid Retina display with True Tone",
      "Apple M3 chip with 8-core CPU and 10-core GPU",
      "16 GB Unified Memory | 512 GB SSD Storage",
      "MagSafe 3 charging port with 18 hours battery life"
    ],
    section: "electronics",
    stock: 25,
    isAssured: true,
    variants: ["16 GB / 256 GB", "16 GB / 512 GB"],
    specs: { "Brand": "Apple", "Model": "MacBook Air M3", "Display": "13.6 inch Liquid Retina", "Processor": "Apple M3 Chip", "RAM": "16 GB Unified Memory", "Storage": "512 GB SSD", "Weight": "1.24 kg" }
  },
  {
    id: "prod-dell-xps13",
    name: "Dell XPS 13 (Intel Core Ultra 7/16 GB/512 GB SSD/Win 11, Platinum)",
    brand: "Dell",
    category: "Electronics",
    subcategory: "Laptops",
    price: 849,
    originalPrice: 124900,
    discountPercentage: 99,
    rating: 4.7,
    ratingCount: 8900,
    image: "https://ts1.mm.bing.net/th?id=OIP.KyRQe5-T8YI9rGGSc7uI7wHaHa&pid=15.1&r=prod-dell-xps13",
    description: "13.4 inch FHD+ InfinityEdge Display | Intel Core Ultra 7 155H | CNC Machined Aluminum | 1.19 kg",
    highlightsList: [
      "13.4 inch InfinityEdge Anti-Glare 500 Nits Display",
      "Intel Core Ultra 7 155H processor with Intel AI Boost",
      "16 GB LPDDR5x RAM | 512 GB PCIe 4.0 NVMe SSD",
      "Seamless glass touchpad and touch function row"
    ],
    section: "electronics",
    stock: 20,
    isAssured: true,
    variants: ["16 GB / 512 GB", "32 GB / 1 TB"],
    specs: { "Brand": "Dell", "Model": "XPS 13", "Processor": "Intel Core Ultra 7 155H", "RAM": "16 GB LPDDR5x", "Storage": "512 GB NVMe SSD", "Weight": "1.19 kg" }
  },
  {
    id: "prod-hp",
    name: "HP Pavilion Gaming (AMD Ryzen 7/16 GB/512 GB SSD/RTX 3050, Shadow Black)",
    brand: "HP",
    category: "Electronics",
    subcategory: "Laptops",
    price: 799,
    originalPrice: 74900,
    discountPercentage: 99,
    rating: 4.5,
    ratingCount: 15400,
    image: "https://ts1.mm.bing.net/th?id=OIP.O-d8I5A6RqAcER11XEM9YQHaHa&pid=15.1&r=prod-hp",
    description: "15.6 inch 144Hz Micro-Edge FHD Display | AMD Ryzen 7 7735HS | NVIDIA GeForce RTX 3050 | B&O Audio",
    highlightsList: [
      "15.6 inch 144Hz Full HD IPS anti-glare display",
      "AMD Ryzen 7 7735HS octa-core gaming processor",
      "NVIDIA GeForce RTX 3050 4GB dedicated graphics",
      "16 GB DDR5 RAM | 512 GB Gen4 NVMe SSD"
    ],
    section: "electronics",
    stock: 35,
    isAssured: false,
    variants: ["16 GB / 512 GB SSD", "16 GB / 1 TB SSD"],
    specs: { "Brand": "HP", "Model": "Pavilion Gaming", "Processor": "AMD Ryzen 7 7735HS", "Graphics": "NVIDIA GeForce RTX 3050", "RAM": "16 GB DDR5", "Storage": "512 GB SSD" }
  },
  {
    id: "prod-asus-rog-zephyrus",
    name: "ASUS ROG Zephyrus G14 (AMD Ryzen 9/16 GB/1 TB SSD/RTX 4060, Eclipse Gray)",
    brand: "ASUS",
    category: "Electronics",
    subcategory: "Laptops",
    price: 899,
    originalPrice: 149900,
    discountPercentage: 99,
    rating: 4.8,
    ratingCount: 11200,
    image: "https://ts1.mm.bing.net/th?id=OIP.U_WoEuNJvY2k4Z2rfPp3vgHaHa&pid=15.1&r=prod-asus-rog-zephyrus",
    description: "14.0 inch 3K 120Hz OLED ROG Nebula Display | AMD Ryzen 9 8945HS | NVIDIA GeForce RTX 4060 | 1.5 kg",
    highlightsList: [
      "14.0 inch 3K (2880 x 1800) 120Hz 0.2ms OLED ROG Nebula Display",
      "AMD Ryzen 9 8945HS processor with Ryzen AI",
      "NVIDIA GeForce RTX 4060 8GB GDDR6 graphics",
      "16 GB LPDDR5X RAM | 1 TB M.2 NVMe PCIe 4.0 SSD"
    ],
    section: "electronics",
    stock: 18,
    isAssured: true,
    variants: ["16 GB / 1 TB", "32 GB / 1 TB"],
    specs: { "Brand": "ASUS", "Model": "ROG Zephyrus G14", "Processor": "AMD Ryzen 9 8945HS", "Graphics": "NVIDIA GeForce RTX 4060 8GB", "RAM": "16 GB LPDDR5X", "Storage": "1 TB SSD" }
  },
  {
    id: "prod-moto-tws-anc",
    name: "Apple AirPods Pro (2nd Gen) with MagSafe Charging Case (USB-C)",
    brand: "Apple",
    category: "Electronics",
    subcategory: "True Wireless",
    price: 799,
    originalPrice: 24900,
    discountPercentage: 97,
    rating: 4.7,
    ratingCount: 52400,
    image: "https://ts1.mm.bing.net/th?id=OIP.pqt1RGriakEJQjacWTaj7wHaHa&pid=15.1&r=prod-moto-tws-anc",
    description: "2x Active Noise Cancellation | Adaptive Audio | Personalized Spatial Audio | IP54 Dust & Water Resistant",
    section: "electronics",
    stock: 80,
    isAssured: true,
    variants: ["USB-C MagSafe Case"],
    specs: { "Brand": "Apple", "Chip": "Apple H2 Headphone Chip", "ANC": "Active Noise Cancellation + Transparency" }
  },
  {
    id: "prod-smart-band-gold",
    name: "Noise ColorFit Pro 5 Max 1.96\" AMOLED Bluetooth Calling Smartwatch (Jet Black)",
    brand: "Noise",
    category: "Electronics",
    subcategory: "Smartwatches",
    price: 799,
    originalPrice: 1299,
    discountPercentage: 38,
    rating: 4.3,
    ratingCount: 34600,
    image: "https://ts1.mm.bing.net/th?id=OIP.XI-2GryBTfHV_EgT7gxQ2gHaI2&pid=15.1&r=prod-smart-band-gold",
    description: "1.96 inch AMOLED Display | TruSync BT Calling | SpO2 & Vo2 Max Tracking | 7-Day Battery",
    section: "electronics",
    stock: 65,
    isAssured: false,
    variants: ["Jet Black", "Elite Silver"],
    specs: { "Brand": "Noise", "Display": "1.96 inch AMOLED 600 Nits", "Water Resistance": "IP68" }
  },
  {
    id: "prod-ps5-pro-2tb",
    name: "Sony PlayStation 5 Slim 1TB Digital & Disc Edition Gaming Console",
    brand: "Sony",
    category: "Electronics",
    subcategory: "Gaming",
    price: 899,
    originalPrice: 54990,
    discountPercentage: 98,
    rating: 4.9,
    ratingCount: 28900,
    image: "https://ts1.mm.bing.net/th?id=OIP.RbEcnKE6b4WsMBNSgQ2LhwHaGF&pid=15.1&r=prod-ps5-pro-2tb",
    description: "1TB Custom Ultra-High Speed SSD | DualSense Wireless Controller | 4K 120Hz Ray Tracing",
    section: "electronics",
    stock: 22,
    isAssured: true,
    variants: ["1TB Disc Edition", "1TB Digital Edition"],
    specs: { "Brand": "Sony", "Model": "PlayStation 5 Slim", "Storage": "1 TB Custom NVMe SSD" }
  },
  {
    id: "prod-canon-cam",
    name: "Canon EOS R50 Mirrorless Camera Body with RF-S 18-45mm Lens (Black)",
    brand: "Canon",
    category: "Electronics",
    subcategory: "Cameras",
    price: 849,
    originalPrice: 62990,
    discountPercentage: 99,
    rating: 4.6,
    ratingCount: 6840,
    image: "https://ts1.mm.bing.net/th?id=OIP.9Sxb3w5iK6Sl72cqWAEWLQHaHa&pid=15.1&r=prod-canon-cam",
    description: "24.2 MP APS-C CMOS Sensor | 4K 30p UHD Uncropped Video | Dual Pixel CMOS AF II",
    section: "electronics",
    stock: 19,
    isAssured: false,
    variants: ["18-45mm Kit", "Creator Vlogging Combo"],
    specs: { "Brand": "Canon", "Model": "EOS R50", "Sensor": "24.2 MP APS-C CMOS" }
  },
  {
    id: "prod-tribit",
    name: "JBL Flip 6 Wireless Portable Bluetooth Speaker with Pro Sound (Black)",
    brand: "JBL",
    category: "Electronics",
    subcategory: "Speakers",
    price: 899,
    originalPrice: 1399,
    discountPercentage: 36,
    rating: 4.5,
    ratingCount: 41200,
    image: "https://ts1.mm.bing.net/th?id=OIP.iJsPJYUDgQbbwjYZTXXf8QHaHa&pid=15.1&r=prod-tribit",
    description: "30W RMS JBL Original Pro Sound | IP67 Waterproof & Dustproof | 12 Hours Playtime",
    section: "electronics",
    stock: 48,
    isAssured: true,
    variants: ["Midnight Black", "Ocean Blue"],
    specs: { "Brand": "JBL", "Model": "Flip 6", "Output": "30W RMS", "Rating": "IP67 Waterproof" }
  },

  // --- FASHION (7 Unique Apparel, Footwear, Watch & Bag Items, 7 Distinct Images) ---
  {
    id: "prod-nike6",
    name: "Nike Revolution 6 Next Nature Running Shoes For Men (University Red)",
    brand: "Nike",
    category: "Fashion",
    subcategory: "Shoes",
    price: 749,
    originalPrice: 3995,
    discountPercentage: 81,
    rating: 4.4,
    ratingCount: 26400,
    image: "https://ts1.mm.bing.net/th?id=OIP.ZhSNwUeicK4oX18XL81WywAAAA&pid=15.1&r=prod-nike6",
    description: "Breathable Plush Mesh Upper | Full-Length Foam Midsole | Durable Computer-Generated Traction Outsole",
    section: "offers",
    stock: 50,
    isAssured: false,
    variants: ["UK 7", "UK 8", "UK 9", "UK 10"],
    specs: { "Brand": "Nike", "Type": "Men's Road Running Shoes", "Color": "University Red / White" }
  },
  {
    id: "prod-wshoes",
    name: "Puma Smash V2 L Perf Unisex White Casual Sneakers",
    brand: "Puma",
    category: "Fashion",
    subcategory: "Shoes",
    price: 749,
    originalPrice: 1199,
    discountPercentage: 38,
    rating: 4.2,
    ratingCount: 18500,
    image: "https://ts1.mm.bing.net/th?id=OIP.Xp467IXXsQ0wrWPvGqvI4gHaHa&pid=15.1&r=prod-wshoes",
    description: "Soft Tumbled Leather Upper | Cushioned SoftFoam+ Sockliner | Non-Marking Rubber Outsole",
    section: "fashion",
    stock: 60,
    isAssured: true,
    variants: ["UK 6", "UK 7", "UK 8", "UK 9"],
    specs: { "Brand": "Puma", "Model": "Smash V2", "Color": "Puma White" }
  },
  {
    id: "prod-shirt",
    name: "Raymond Men's Regular Fit Solid Pure Cotton Formal Shirt (Sky Blue)",
    brand: "Raymond",
    category: "Fashion",
    subcategory: "Men's Clothing",
    price: 499,
    originalPrice: 899,
    discountPercentage: 44,
    rating: 4.2,
    ratingCount: 15200,
    image: "https://ts1.mm.bing.net/th?id=OIP.G7SuCVfRyg3Y0QdOGWJ18AHaJ4&pid=15.1&r=prod-shirt",
    description: "100% Combed Giza Cotton | Semi-Cutaway Collar | Wrinkle-Resistant Finish | Full Sleeve",
    section: "fashion",
    stock: 80,
    isAssured: false,
    variants: ["38 (S)", "40 (M)", "42 (L)", "44 (XL)"],
    specs: { "Brand": "Raymond", "Fabric": "100% Pure Cotton", "Fit": "Regular Fit" }
  },
  {
    id: "prod-jeans",
    name: "Levi's Men's 511 Slim Fit Stretchable Mid-Rise Blue Jeans",
    brand: "Levi's",
    category: "Fashion",
    subcategory: "Men's Clothing",
    price: 699,
    originalPrice: 1199,
    discountPercentage: 42,
    rating: 4.3,
    ratingCount: 34100,
    image: "https://ts1.mm.bing.net/th?id=OIP.25h9vof73D8_PRuAmrP5qQHaHa&pid=15.1&r=prod-jeans",
    description: "98% Cotton, 2% Elastane | Classic 5-Pocket Indigo Wash | Slim Through Seat and Thigh",
    section: "fashion",
    stock: 75,
    isAssured: true,
    variants: ["30", "32", "34", "36"],
    specs: { "Brand": "Levi's", "Fit": "511 Slim Fit", "Rise": "Mid Rise" }
  },
  {
    id: "prod-kurti",
    name: "Biba Women's Floral Printed Pure Cotton Straight Kurta with Palazzo",
    brand: "Biba",
    category: "Fashion",
    subcategory: "Women's Clothing",
    price: 599,
    originalPrice: 999,
    discountPercentage: 40,
    rating: 4.3,
    ratingCount: 19500,
    image: "https://ts1.mm.bing.net/th?id=OIP.6V9pHSCcs7YsKwUqH2f0nQHaJ4&pid=15.1&r=prod-kurti",
    description: "Breathable 100% Cambric Cotton | Three-Quarter Sleeves | Festive Foil Print | Calf Length",
    section: "fashion",
    stock: 65,
    isAssured: false,
    variants: ["S", "M", "L", "XL", "XXL"],
    specs: { "Brand": "Biba", "Fabric": "100% Pure Cotton", "Style": "Straight Kurta Set" }
  },
  {
    id: "prod-saree",
    name: "Kanjivaram Woven Banarasi Art Silk Festive Saree with Unstitched Blouse",
    brand: "Kalini",
    category: "Fashion",
    subcategory: "Women's Clothing",
    price: 649,
    originalPrice: 1199,
    discountPercentage: 46,
    rating: 4.4,
    ratingCount: 28900,
    image: "https://ts1.mm.bing.net/th?id=OIP.DjZpKOS-fP7z-a7Wwod9yQHaJ4&pid=15.1&r=prod-saree",
    description: "Rich Zari Jacquard Temple Border | 5.5m Saree + 0.8m Blouse Piece | Wedding & Festive Wear",
    section: "fashion",
    stock: 90,
    isAssured: true,
    variants: ["Free Size"],
    specs: { "Brand": "Kalini", "Weave": "Banarasi Zari Woven", "Length": "6.3 Meters with Blouse" }
  },
  {
    id: "prod-watch",
    name: "Casio Edifice Chronograph Stainless Steel Analog Watch For Men (EFV-540D)",
    brand: "Casio",
    category: "Fashion",
    subcategory: "Watches",
    price: 849,
    originalPrice: 1399,
    discountPercentage: 39,
    rating: 4.5,
    ratingCount: 22100,
    image: "https://ts1.mm.bing.net/th?id=OIP.qpYqlGfAmZaOwGH0N6a75gHaKs&pid=15.1&r=prod-watch",
    description: "100m Water Resistance | Mineral Crystal Glass | Stainless Steel Band | Tachymeter Stopwatch",
    section: "fashion",
    stock: 45,
    isAssured: false,
    variants: ["Silver / Black Dial"],
    specs: { "Brand": "Casio", "Series": "Edifice", "Water Resistance": "100 Meters" }
  },

  // --- HOME & APPLIANCES (6 Unique Items, 6 Distinct Images) ---
  {
    id: "prod-lg-oled-c4-65",
    name: "LG 139 cm (55 inch) Ultra HD (4K) LED Smart WebOS TV (55UR7500PSC)",
    brand: "LG",
    category: "Appliances",
    subcategory: "Televisions",
    price: 899,
    originalPrice: 64990,
    discountPercentage: 98,
    rating: 4.6,
    ratingCount: 22500,
    image: "https://ts1.mm.bing.net/th?id=OIP.FGE-5DBaTX0mHtEvTtcSawHaHa&pid=15.1&r=prod-lg-oled-c4-65",
    description: "α5 AI Processor 4K Gen6 | HDR10 Pro | AI Sound Pro (Virtual 5.1.2 Up-mix) | WebOS 23",
    section: "appliances",
    stock: 28,
    isAssured: true,
    variants: ["43 inch", "55 inch", "65 inch"],
    specs: { "Brand": "LG", "Screen Size": "55 inch (139 cm)", "Resolution": "4K Ultra HD (3840 x 2160)" }
  },
  {
    id: "prod-wp75",
    name: "Whirlpool 7.5 kg 5 Star Stainwash Pro Fully Automatic Top Load Washing Machine",
    brand: "Whirlpool",
    category: "Appliances",
    subcategory: "Washing Machines",
    price: 749,
    originalPrice: 24990,
    discountPercentage: 97,
    rating: 4.4,
    ratingCount: 31400,
    image: "https://ts1.mm.bing.net/th?id=OIP.nFSs8ZG9eYVvcGiWl3TmAAHaHa&pid=15.1&r=prod-wp75",
    description: "In-Built Heater Removes 99.9% Germs | 6th Sense Technology | Hard Water Wash Program",
    section: "appliances",
    stock: 35,
    isAssured: false,
    variants: ["7.0 kg", "7.5 kg", "8.5 kg"],
    specs: { "Brand": "Whirlpool", "Capacity": "7.5 kg", "Energy Rating": "5 Star BEE" }
  },
  {
    id: "prod-samsung324",
    name: "Samsung 324 L 3 Star Convertible 5-in-1 Digital Inverter Double Door Refrigerator",
    brand: "Samsung",
    category: "Appliances",
    subcategory: "Refrigerators",
    price: 799,
    originalPrice: 39990,
    discountPercentage: 98,
    rating: 4.5,
    ratingCount: 16700,
    image: "https://ts1.mm.bing.net/th?id=OIP.j4vgCOThxrGuwqzlCRMivQHaF6&pid=15.1&r=prod-samsung324",
    description: "Twin Cooling Plus | Convertible 5-in-1 Modes | Stabilizer Free Operation | 20 Yr Compressor Warranty",
    section: "appliances",
    stock: 18,
    isAssured: true,
    variants: ["253 L", "324 L Luxe Inox"],
    specs: { "Brand": "Samsung", "Capacity": "324 Litres", "Type": "Frost Free Double Door" }
  },
  {
    id: "prod-chair",
    name: "Green Soul Monster Ultimate Series S Multi-Functional Ergonomic Gaming & Office Chair",
    brand: "Green Soul",
    category: "Home",
    subcategory: "Furniture",
    price: 699,
    originalPrice: 18990,
    discountPercentage: 96,
    rating: 4.6,
    ratingCount: 31200,
    image: "https://ts1.mm.bing.net/th?id=OIP.LXyy5zVgTbUo_L0FeDCjsgHaHa&pid=15.1&r=prod-chair",
    description: "Breathable Spacetek Fabric | 4D Adjustable Armrests | 180° Recline | Memory Foam Neck & Lumbar Pillow",
    section: "home",
    stock: 30,
    isAssured: false,
    variants: ["Black & Red", "All Black"],
    specs: { "Brand": "Green Soul", "Material": "Spacetek Breathable Fabric + PU", "Warranty": "3 Years" }
  },
  {
    id: "prod-philipsaf",
    name: "Philips HD9252/90 Digital Touch Panel Air Fryer with Rapid Air Technology (4.1 L)",
    brand: "Philips",
    category: "Home",
    subcategory: "Kitchen Appliances",
    price: 599,
    originalPrice: 11990,
    discountPercentage: 95,
    rating: 4.6,
    ratingCount: 38900,
    image: "https://ts1.mm.bing.net/th?id=OIP.GPPpvTva93HG1kfte77dswHaHa&pid=15.1&r=prod-philipsaf",
    description: "Up to 90% Less Fat Cooking | 7 Pre-Set Touch Menus | 1400W QuickHeat | Dishwasher Safe Basket",
    section: "home",
    stock: 65,
    isAssured: true,
    variants: ["4.1 Litres Digital"],
    specs: { "Brand": "Philips", "Capacity": "4.1 Litres", "Power": "1400 Watts" }
  },
  {
    id: "prod-wakefit",
    name: "Wakefit Orthopedic Memory Foam 8-inch Medium Firm Queen Size Mattress",
    brand: "Wakefit",
    category: "Home",
    subcategory: "Mattresses",
    price: 649,
    originalPrice: 19990,
    discountPercentage: 97,
    rating: 4.6,
    ratingCount: 48900,
    image: "https://ts1.mm.bing.net/th?id=OIP.MhFhmQXt4S5AT_OCgwYepQHaIJ&pid=15.1&r=prod-wakefit",
    description: "7-Zone Differential Pressure Support | Removable Spun Knitted Zipper Cover | 10 Years Warranty",
    section: "home",
    stock: 40,
    isAssured: false,
    variants: ["Queen (78x60x8)", "King (78x72x8)"],
    specs: { "Brand": "Wakefit", "Dimensions": "78 x 60 x 8 inch", "Warranty": "10 Years" }
  },

  // --- BEAUTY, GROCERY, TRAVEL, SPORTS, BOOKS & TOYS (6 Unique Items, 6 Distinct Images) ---
  {
    id: "prod-serum-nic",
    name: "Minimalist 10% Niacinamide Face Serum with Zinc for Blemishes & Oil Control (30 ml)",
    brand: "Minimalist",
    category: "Beauty",
    subcategory: "Skincare",
    price: 299,
    originalPrice: 499,
    discountPercentage: 40,
    rating: 4.4,
    ratingCount: 41200,
    image: "https://ts1.mm.bing.net/th?id=OIP.Duikxki679_V2estyd_T3gHaHa&pid=15.1&r=prod-serum-nic",
    description: "Reduces Acne Marks & Sebum | 10% Pure Vitamin B3 + 1% Zinc PCA | Fragrance-Free & Non-Comedogenic",
    section: "beauty",
    stock: 95,
    isAssured: true,
    variants: ["30 ml"],
    specs: { "Brand": "Minimalist", "Volume": "30 ml", "Skin Type": "All Skin Types" }
  },
  {
    id: "prod-trimmer-phil",
    name: "Philips BT3231/15 Smart Beard Trimmer with 20 Lock-in Length Settings (Green)",
    brand: "Philips",
    category: "Beauty",
    subcategory: "Grooming",
    price: 549,
    originalPrice: 899,
    discountPercentage: 39,
    rating: 4.5,
    ratingCount: 27800,
    image: "https://ts1.mm.bing.net/th?id=OIP.pbkZ5qn2ArPTH6ir8W4zQwHaHa&pid=15.1&r=prod-trimmer-phil",
    description: "Lift & Trim System Cuts 30% Faster | 60 Mins Cordless Use | Self-Sharpening Titanium Coated Blades",
    section: "beauty",
    stock: 60,
    isAssured: false,
    variants: ["BT3231/15"],
    specs: { "Brand": "Philips", "Runtime": "60 Minutes", "Settings": "0.5mm to 10mm (20 Steps)" }
  },
  {
    id: "prod-groc-almond",
    name: "Happilo 100% Natural Premium California Almonds Value Pack (1 kg Pouch)",
    brand: "Happilo",
    category: "Grocery",
    subcategory: "Dry Fruits",
    price: 449,
    originalPrice: 699,
    discountPercentage: 36,
    rating: 4.6,
    ratingCount: 54100,
    image: "https://ts1.mm.bing.net/th?id=OIP.yETo2EW4OIZ0TG6Zq4A3SQHaHa&pid=15.1&r=prod-groc-almond",
    description: "Rich in Protein, Vitamin E & Omega-3 | Handpicked Crunchy Whole Badam | Zero Cholesterol",
    section: "grocery",
    stock: 90,
    isAssured: true,
    variants: ["500 g", "1 kg Value Pack"],
    specs: { "Brand": "Happilo", "Weight": "1 kg", "Origin": "California, USA" }
  },
  {
    id: "prod-groc-rice",
    name: "Daawat Rozana Super Aged Long Grain Aromatic Basmati Rice (5 kg Bag)",
    brand: "Daawat",
    category: "Grocery",
    subcategory: "Staples",
    price: 349,
    originalPrice: 525,
    discountPercentage: 34,
    rating: 4.4,
    ratingCount: 35100,
    image: "https://ts1.mm.bing.net/th?id=OIP.EEt-QZm0OvgWhSAuzgs3-QHaHa&pid=15.1&r=prod-groc-rice",
    description: "Aged up to 1.5 Years for Fluffy Non-Sticky Grains | Rich Traditional Aroma | 5 kg Family Pack",
    section: "grocery",
    stock: 150,
    isAssured: false,
    variants: ["5 kg", "10 kg"],
    specs: { "Brand": "Daawat", "Weight": "5 kg", "Grain": "Long Grain Basmati" }
  },
  {
    id: "prod-luggage-at",
    name: "American Tourister Curio Polypropylene 68 cm Medium 8-Wheel Hard Trolley Suitcase",
    brand: "American Tourister",
    category: "Travel",
    subcategory: "Luggage",
    price: 749,
    originalPrice: 7999,
    discountPercentage: 91,
    rating: 4.5,
    ratingCount: 16400,
    image: "https://ts1.mm.bing.net/th?id=OIP.452fe5aW6ufiR9F1FYgJIQHaHa&pid=15.1&r=prod-luggage-at",
    description: "Scratch-Resistant Wave Shell | Recessed TSA Number Lock | Duosaf Security Zipper | 360° Smooth Wheels",
    section: "travel",
    stock: 25,
    isAssured: true,
    variants: ["Cabin 55cm", "Medium 68cm", "Large 80cm"],
    specs: { "Brand": "American Tourister", "Size": "68 cm Check-in", "Lock": "Recessed TSA Lock" }
  },
  {
    id: "prod-book-habits",
    name: "Atomic Habits by James Clear — An Easy & Proven Way to Build Good Habits (Paperback)",
    brand: "Penguin Random House",
    category: "Books",
    subcategory: "Self-Help",
    price: 249,
    originalPrice: 449,
    discountPercentage: 45,
    rating: 4.8,
    ratingCount: 64200,
    image: "https://ts1.mm.bing.net/th?id=OIP.tUWtnD5933CC3oLZb88LYAHaHa&pid=15.1&r=prod-book-habits",
    description: "#1 New York Times Bestseller | Over 15 Million Copies Sold | Original Unabridged English Edition",
    section: "books",
    stock: 120,
    isAssured: false,
    variants: ["Paperback", "Hardcover"],
    specs: { "Author": "James Clear", "Publisher": "Random House Business", "Language": "English" }
  }
];

function generateMassiveCatalogue() {
  const generated = [];
  const CATEGORIES_CONFIG = [
    {
      name: "Mobiles",
      brands: ["Apple", "Samsung", "Motorola", "Nothing", "OnePlus", "Google Pixel", "Xiaomi", "Realme", "Vivo", "OPPO", "POCO", "iQOO"],
      subcategories: ["Smartphones", "5G Mobiles", "Gaming Phones", "Foldable Phones", "Tablets", "Feature Phones", "Fast Chargers", "Power Banks", "Phone Cases", "TWS Earbuds"],
      modelTemplates: [
        "{brand} Neo {num} Smartphone ({color}, {storage})",
        "{brand} Ultra {num} Pro 5G ({color}, {storage})",
        "{brand} GT {num} Turbo Gaming Phone ({color}, {storage})",
        "{brand} Fold {num} 5G Foldable ({color}, {storage})",
        "{brand} Pad {num} Wi-Fi+5G Tablet ({color}, {storage})",
        "{brand} Classic {num} Dual SIM Keypad Phone ({color})",
        "{brand} {num}W GaN SuperVOOC Fast Charger ({color})",
        "{brand} {num}00mAh 22.5W Fast Charging Power Bank ({color})",
        "{brand} MagSafe Armor Bumper Case #{num} ({color})",
        "{brand} Buds {num} Pro ANC True Wireless Earbuds ({color})"
      ],
      colors: ["Pantone Tapestry", "Desert Titanium", "Obsidian Black", "Space Silver", "Flowy Emerald", "Marshmallow Blue", "Ultramarine", "Titanium Gray", "Champagne Gold", "Frost White"],
      storages: ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB"]
    },
    {
      name: "Electronics",
      brands: ["Sony", "Dell", "HP", "Lenovo", "ASUS", "Apple", "Bose", "Sennheiser", "JBL", "boAt", "Noise", "Amazfit", "Logitech", "SanDisk", "Canon", "DJI"],
      subcategories: ["Laptops", "Gaming Laptops", "Smartwatches", "Earbuds", "Headphones", "Bluetooth Speakers", "Cameras", "Monitors", "Keyboards", "Storage & Drives"],
      modelTemplates: [
        "{brand} {num} Air Thin & Light Laptop ({color}, {storage})",
        "{brand} Legion {num} RTX Gaming Laptop ({color}, {storage})",
        "{brand} Watch {num} Pro AMOLED GPS Smartwatch ({color})",
        "{brand} Pods {num} ANC Wireless Earbuds ({color})",
        "{brand} Studio {num} Over-Ear ANC Headphones ({color})",
        "{brand} SoundBox {num}W Portable Bluetooth Speaker ({color})",
        "{brand} Alpha {num} 4K Mirrorless Camera ({color})",
        "{brand} UltraSharp {num}-inch 4K IPS Monitor ({color})",
        "{brand} Mech {num} Wireless RGB Mechanical Keyboard ({color})",
        "{brand} Extreme {num}0X Portable NVMe SSD ({color}, {storage})"
      ],
      colors: ["Space Grey", "Obsidian Black", "Silver Frost", "Midnight Blue", "Platinum", "Graphite", "Rose Gold", "Charcoal", "Natural Titanium", "Teal Green"],
      storages: ["256 GB SSD", "512 GB SSD", "1 TB NVMe", "16 GB RAM", "32 GB RAM"]
    },
    {
      name: "Fashion",
      brands: ["Levi's", "Allen Solly", "Peter England", "US Polo", "Nike", "Puma", "Adidas", "Manyavar", "FabIndia", "Biba", "Zara", "Vero Moda", "Woodland", "Red Tape", "Crocs", "Fossil"],
      subcategories: ["Men's T-Shirts", "Shirts", "Jeans", "Trousers", "Kurtas", "Women's Sarees", "Kurtis", "Dresses", "Footwear", "Watches & Accessories"],
      modelTemplates: [
        "{brand} Pure Cotton Round Neck T-Shirt #{num} ({color}, {size})",
        "{brand} Tailored Slim Fit Formal Shirt #{num} ({color}, {size})",
        "{brand} Stretchable Mid-Rise Denim Jeans #{num} ({color}, {size})",
        "{brand} Classic Pleated Formal Trousers #{num} ({color}, {size})",
        "{brand} Festive Embroidered Men's Kurta #{num} ({color}, {size})",
        "{brand} Woven Zari Silk Festive Saree #{num} ({color})",
        "{brand} Floral Printed Straight Kurti Set #{num} ({color}, {size})",
        "{brand} Elegant A-Line Midi Dress #{num} ({color}, {size})",
        "{brand} Pro Cushion Running & Casual Shoes #{num} ({color}, {size})",
        "{brand} Chronograph Analog Wrist Watch #{num} ({color})"
      ],
      colors: ["Royal Navy", "Jet Black", "Burgundy", "Olive Green", "Maroon", "Mustard Yellow", "Ivory Cream", "Sky Blue", "Coral Pink", "Emerald"],
      storages: ["S", "M", "L", "XL", "XXL", "UK 7", "UK 8", "UK 9", "UK 10", "Free Size"]
    },
    {
      name: "Toys",
      brands: ["LEGO", "Hot Wheels", "Hasbro", "Barbie", "Fisher-Price", "Nerf", "Funko", "Marvel", "Disney", "Baybee", "Smartivity", "Funskool"],
      subcategories: ["Building Sets", "RC Cars & Vehicles", "Action Figures", "Dolls & Playsets", "Board Games", "STEM Educational Kits", "Plush Soft Toys", "Electric Ride-Ons", "Outdoor Play", "Puzzles"],
      modelTemplates: [
        "{brand} Master {num}0-Piece Building Blocks Set ({color})",
        "{brand} Turbo {num} High-Speed 4WD RC Car ({color})",
        "{brand} Collector Hero #{num} Posable Action Figure ({color})",
        "{brand} Dreamhouse Fashion Doll Playset #{num} ({color})",
        "{brand} Strategy Quest #{num} Family Board Game ({color})",
        "{brand} Robotics & Science Lab STEM Kit #{num} ({color})",
        "{brand} Cuddle Plush Velvet Teddy Companion #{num} ({color})",
        "{brand} Rechargeable Kids Electric Ride-On Jeep #{num} ({color})",
        "{brand} Pro Blaster Target Outdoor Play Kit #{num} ({color})",
        "{brand} {num}0-Piece 3D Jigsaw Puzzle Box ({color})"
      ],
      colors: ["Electric Blue", "Vibrant Red", "Sunny Yellow", "Neon Green", "Pastel Pink", "Classic Orange", "Royal Purple", "Silver Chrome", "Golden Glow", "Teal"],
      storages: ["Ages 3+", "Ages 5+", "Ages 8+", "Collector Pack", "Deluxe Edition"]
    },
    {
      name: "Home",
      brands: ["Philips", "Prestige", "Hawkins", "Kent", "Bajaj", "Morphy Richards", "Wakefit", "Green Soul", "Urban Ladder", "D'Decor", "Bombay Dyeing", "Solimo"],
      subcategories: ["Cookware & Pots", "Air Fryers & Blenders", "Water Purifiers", "Bedding & Linen", "Curtains & Drapes", "Ergonomic Chairs", "Plant Stands", "Home Decor & Art", "Lighting & Lamps", "Storage & Organizers"],
      modelTemplates: [
        "{brand} Tri-Ply Non-Stick Cookware Set #{num} ({color})",
        "{brand} Digital Rapid Crisp Air Fryer #{num} ({color})",
        "{brand} RO+UV+UF Alkaline Water Purifier #{num} ({color})",
        "{brand} Orthopedic Memory Foam Mattress #{num} ({color}, {storage})",
        "{brand} Room Darkening Blackout Curtain Pair #{num} ({color})",
        "{brand} High-Back Lumbar Ergonomic Office Chair #{num} ({color})",
        "{brand} 3-Tier Wrought Iron Balcony Plant Stand #{num} ({color})",
        "{brand} Handcrafted Metal Wall Art & Decor #{num} ({color})",
        "{brand} Warm LED Ambient Designer Table Lamp #{num} ({color})",
        "{brand} Modular Multipurpose Storage Rack #{num} ({color})"
      ],
      colors: ["Warm Beige", "Charcoal Gray", "Midnight Blue", "Forest Green", "Rose Gold", "Terracotta", "Brushed Steel", "Pure White", "Walnut Brown", "Mustard Yellow"],
      storages: ["Single", "Queen", "King", "5 Litres", "3 Litres", "Set of 3", "Set of 4", "750W", "1200W", "Standard"]
    },
    {
      name: "Appliances",
      brands: ["LG", "Samsung", "Sony", "Daikin", "Voltas", "Whirlpool", "Bosch", "IFB", "Dyson", "Haier", "Panasonic", "Carrier"],
      subcategories: ["Smart TVs", "OLED & QLED TVs", "Refrigerators", "Washing Machines", "Air Conditioners", "Microwaves", "Chimneys", "Vacuum Cleaners", "Geysers", "Air Purifiers"],
      modelTemplates: [
        "{brand} Series {num} 4K Ultra HD Smart LED TV ({color}, {storage})",
        "{brand} Vision {num} 4K Quantum OLED Smart TV ({color}, {storage})",
        "{brand} Convertible Frost-Free Refrigerator #{num} ({color}, {storage})",
        "{brand} AI Direct Drive Automatic Washing Machine #{num} ({color}, {storage})",
        "{brand} 5-Star Dual Inverter Split AC #{num} ({color}, {storage})",
        "{brand} Convection Grill Microwave Oven #{num} ({color}, {storage})",
        "{brand} Auto-Clean Filterless Kitchen Chimney #{num} ({color})",
        "{brand} Cyclone Cordless Vacuum Cleaner #{num} ({color})",
        "{brand} 5-Star Instant Storage Water Geyser #{num} ({color}, {storage})",
        "{brand} True HEPA Smart Air Purifier #{num} ({color})"
      ],
      colors: ["Inox Steel", "Piano Black", "Metallic Silver", "Matte Gray", "Floral Maroon", "Crystal White", "Brushed Graphite", "Navy", "Rose Bronze", "Deep Slate"],
      storages: ["55 Inch", "65 Inch", "43 Inch", "350 Litres", "8 Kg", "1.5 Ton", "28 Litres", "25 Litres", "15 Litres", "Smart Inverter"]
    },
    {
      name: "Beauty",
      brands: ["Dior", "Chanel", "Minimalist", "The Derma Co", "Maybelline", "L'Oreal", "Philips", "Beardo", "Plum", "Mamaearth", "Forest Essentials", "Neutrogena"],
      subcategories: ["Perfumes & Fragrances", "Face Serums", "Sunscreens", "Cleansers & Facewashes", "Lipsticks", "Foundations", "Hair Care", "Beard Trimmers", "Grooming Kits", "Moisturizers"],
      modelTemplates: [
        "{brand} Luxury Eau de Parfum #{num} ({color}, {storage})",
        "{brand} 10% Niacinamide Clarifying Face Serum #{num} ({color}, {storage})",
        "{brand} SPF 50 PA++++ Matte Aqua Gel Sunscreen #{num} ({color}, {storage})",
        "{brand} Salicylic Gentle Foaming Face Cleanser #{num} ({color}, {storage})",
        "{brand} SuperStay Matte Velvet Lipstick #{num} ({color})",
        "{brand} Fit Me Poreless Liquid Foundation #{num} ({color}, {storage})",
        "{brand} Argan & Keratin Repair Hair Care Serum #{num} ({color}, {storage})",
        "{brand} Cordless Precision Beard Trimmer #{num} ({color})",
        "{brand} All-in-One Men's Grooming Kit #{num} ({color})",
        "{brand} Hyaluronic Deep Hydration Moisturizer #{num} ({color}, {storage})"
      ],
      colors: ["Golden Amber", "Rose Blush", "Matte Crimson", "Nude Mocha", "Emerald", "Purple", "Charcoal", "Pure Pearl", "Velvet Plum", "Sunset Peach"],
      storages: ["100 ml", "50 ml", "30 ml", "200 ml", "500 ml", "4.5g", "Pack of 2", "Pack of 3", "Travel Size", "Full Size"]
    },
    {
      name: "Grocery",
      brands: ["Tata Tea", "Nescafe", "Kellogg's", "Happilo", "Nutraj", "Borges", "Ferrero Rocher", "Daawat", "24 Mantra", "Organic India", "Saffola", "Cadbury"],
      subcategories: ["Teas & Infusions", "Coffees", "Dry Fruits & Nuts", "Breakfast Cereals", "Organic Pulses", "Healthy Oils", "Chocolates", "Basmati Rice", "Spices", "Health Drinks"],
      modelTemplates: [
        "{brand} Gold Leaf Assam Tea Value Pack #{num} ({color}, {storage})",
        "{brand} Freeze-Dried Arabica Instant Coffee #{num} ({color}, {storage})",
        "{brand} Premium California Almonds & Cashews #{num} ({color}, {storage})",
        "{brand} Crunchy Multigrain Fruit & Nut Muesli #{num} ({color}, {storage})",
        "{brand} Unpolished Organic Toor Dal & Pulses #{num} ({color}, {storage})",
        "{brand} Cold-Pressed Extra Virgin Olive Oil #{num} ({color}, {storage})",
        "{brand} Gourmet Hazelnut Praline Chocolate Box #{num} ({color}, {storage})",
        "{brand} Super Aged Long Grain Basmati Rice #{num} ({color}, {storage})",
        "{brand} Hand-Ground Royal Garam Masala Blend #{num} ({color}, {storage})",
        "{brand} Chocolate Malt Nutrition Health Drink #{num} ({color}, {storage})"
      ],
      colors: ["Golden Amber", "Walnut Brown", "Ruby Red", "Forest Green", "Champagne Gold", "Maroon", "Warm Beige", "Pure White", "Terracotta", "Mustard Yellow"],
      storages: ["1 kg", "500 g", "250 g", "2 kg", "5 kg", "1 Litre", "2 Litres", "Pack of 2", "Pack of 4", "Family Pack"]
    },
    {
      name: "Sports",
      brands: ["MRF", "Nivia", "Yonex", "Cosco", "Boldfit", "Decathlon", "Strauss", "Speedo", "Wilson", "Spalding", "Puma", "Kiprun"],
      subcategories: ["Cricket Equipment", "Footballs", "Badminton Rackets", "Dumbbells & Weights", "Yoga & Pilates", "Treadmills", "Hybrid Cycles", "Fitness Accessories", "Swimming Gear", "Sports Footwear"],
      modelTemplates: [
        "{brand} Grade-1 English Willow Cricket Bat #{num} ({color}, {storage})",
        "{brand} FIFA Pro Match Stitched Football #{num} ({color}, {storage})",
        "{brand} Carbon Graphite Strung Badminton Racket #{num} ({color})",
        "{brand} Hex Rubber Encased Dumbbell Pair #{num} ({color}, {storage})",
        "{brand} 6mm Anti-Slip Eco Alignment Yoga Mat #{num} ({color})",
        "{brand} Foldable Motorized Cardio Treadmill #{num} ({color})",
        "{brand} 21-Speed Alloy Disc Brake Hybrid Cycle #{num} ({color}, {storage})",
        "{brand} Heavy-Duty Resistance Toning Band Kit #{num} ({color})",
        "{brand} Anti-Fog UV Shield Pro Swim Goggles #{num} ({color})",
        "{brand} High-Rebound Court & Turf Sports Shoes #{num} ({color}, {storage})"
      ],
      colors: ["Champion Blue", "Neon Orange", "Obsidian Black", "Optic Yellow", "Crimson Red", "Metallic Silver", "Emerald", "Pure White", "Charcoal", "Green"],
      storages: ["Full Size SH", "Size 5", "Size 4", "20 Kg Set", "10 Kg Pair", "6mm", "27.5T", "Pack of 3", "Adjustable", "Standard"]
    },
    {
      name: "Books",
      brands: ["Penguin", "HarperCollins", "Bloomsbury", "Rupa", "Vintage", "Oxford", "Simon & Schuster", "Pan Macmillan", "Hachette", "Marvel"],
      subcategories: ["Fiction & Thrillers", "Self-Help", "Business & Finance", "Academic & Exams", "Graphic Novels & Manga", "Biographies", "Children's Stories", "History & Politics", "Cookbooks", "Philosophy"],
      modelTemplates: [
        "{brand} The Midnight Odyssey Thriller Vol. {num} ({color})",
        "{brand} Atomic Mastery & Daily Habits Ed. {num} ({color})",
        "{brand} Psychology of Wealth & Investing Vol. {num} ({color})",
        "{brand} Complete Competitive Exam Guide {num} ({color})",
        "{brand} Illustrated Collector Manga Omnibus #{num} ({color})",
        "{brand} The Untold Biography of Visionaries #{num} ({color})",
        "{brand} Illustrated Bedtime Wonder Tales #{num} ({color})",
        "{brand} Chronicles of Modern Civilization Vol. {num} ({color})",
        "{brand} Masterchef Authentic Indian Kitchen Vol. {num} ({color})",
        "{brand} Meditations on Wisdom & Mind Vol. {num} ({color})"
      ],
      colors: ["Hardcover Edition", "Paperback Special", "Deluxe Gold Foil", "Collector Boxset", "Anniversary Edition", "Illustrated Edition", "Compact Pocket", "Author Signed", "Limited Print", "Standard Edition"],
      storages: ["Paperback", "Hardcover", "Box Set", "Volume 1", "Complete Series"]
    }
  ];

  let idCounter = 1;
  CATEGORIES_CONFIG.forEach(cat => {
    for (let i = 0; i < 101; i++) {
      cat.subcategories.forEach((sub, subIdx) => {
        const validBrands = SUBCATEGORY_BRANDS_MAP[sub] || cat.brands;
        const brand = validBrands[(i + subIdx) % validBrands.length];
        const template = cat.modelTemplates[subIdx % cat.modelTemplates.length];
        const color = cat.colors[(i * 7 + subIdx) % cat.colors.length];
        const storage = cat.storages[(i * 3) % cat.storages.length];
        const num = ((i * 13 + subIdx * 7) % 90) + 10;

        const name = template
          .replace("{brand}", brand)
          .replace("{subcat}", sub)
          .replace("{color}", color)
          .replace("{storage}", storage)
          .replace("{size}", storage)
          .replace("{num}", num);

        const prodId = `prod-gen-${idCounter++}`;
        const price = 149 + ((i * 37 + subIdx * 53) % 751);
        const originalPrice = Math.max(price + 600, price * (2 + ((i % 5) * 0.8)));
        const discPct = Math.min(99, Math.max(35, Math.round(((originalPrice - price) / originalPrice) * 100)));

        const isLive = (i % 7 === 0);
        const isSponsored = (i % 8 === 0);
        const isAssured = (i % 3 !== 0);
        const rating = Number((3.9 + ((i % 11) * 0.1)).toFixed(1));
        const ratingCount = 350 + ((i * 733 + subIdx * 191) % 85000);
        const ratingCountFormatted = ratingCount > 1000 ? (ratingCount / 1000).toFixed(1) + "K+" : ratingCount;

        const badges = ["Top Discount of the Sale", "In Demand", "Special Price", "Hot Deal", "Limited Time Offer"];
        const badge = badges[(i + subIdx) % badges.length];
        const deliverySpeed = (i % 3 === 0) ? "Get in 13 Minutes" : "Get it by Tomorrow";
        const warranty = `1 year warranty by ${brand}`;

        const itemObj = {
          id: prodId,
          name: name,
          brand: brand,
          category: cat.name,
          subcategory: sub,
          price: price,
          referenceSellingPrice: price,
          originalPrice: Math.round(originalPrice),
          discountPercentage: discPct,
          rating: rating,
          ratingCount: ratingCount,
          ratingCountFormatted: ratingCountFormatted,
          image: "",
          description: `${name} | 100% Genuine Certified Quality with Flipkart Assured Fast Doorstep Delivery.`,
          highlightsList: [
            `100% Authentic ${brand} Product`,
            `Special Festival Discount: ${discPct}% Off`,
            `Fast Express Doorstep Delivery`,
            `7 Days Replacement & 1 Year Manufacturer Warranty`
          ],
          specsPills: [brand, sub, color],
          bankOfferText: `₹${Math.max(99, price - 30)} with Exchange offer + more`,
          section: "all",
          stock: 50 + (i % 100),
          isAssured: isAssured,
          isLive: isLive,
          isSponsored: isSponsored,
          badge: badge,
          deliverySpeed: deliverySpeed,
          warranty: warranty,
          promoReductionApplied: true
        };
        itemObj.image = getAccurateProductStudioImage(itemObj, 0);
        generated.push(itemObj);
      });
    }
  });

  return generated;
}

function buildExpandedCatalogue() {
  const baseCatalog = RAW_SEED_PRODUCTS.map((p, idx) => {
    // Explicit user rule: Every gadget and product price slashed under 900
    const rawPrice = Number(p.price || 499);
    const sellingPrice = Math.min(899, Math.max(99, Math.round(rawPrice)));
    const mrp = Math.max(sellingPrice + 200, Math.round(Number(p.originalPrice || sellingPrice * 3.5)));
    const disc = Math.min(99, Math.max(15, Math.round(((mrp - sellingPrice) / mrp) * 100)));
    const enriched = {
      ...p,
      price: sellingPrice,
      referenceSellingPrice: sellingPrice,
      originalPrice: mrp,
      discountPercentage: disc,
      isAssured: p.isAssured !== undefined ? p.isAssured : idx % 2 === 0,
      badge: p.badge || (disc > 75 ? `${disc}% Off` : "Top Discount"),
      promoReductionApplied: true
    };
    enriched.image = getAccurateProductStudioImage(enriched, 0);
    return enriched;
  });

  const generated = generateMassiveCatalogue();
  return [...baseCatalog, ...generated];
}

const DEFAULT_PRODUCTS = buildExpandedCatalogue();

// ================= ALL 8 USER-UPLOADED FLIPKART BANNERS (Zero Old Banners) =================
const SWAPPABLE_CELEBRITY_BANNERS = {
  // 2x2 Homepage Promotional Posters (4 User-Uploaded Banners)
  "celeb-banner-fashion":
    "/assets/aistudio/banner_big_diwali_zest.jpg",
  "celeb-banner-mobiles":
    "/assets/aistudio/banner_bbd_sale_is_live_calendar.jpg",
  "celeb-banner-electronics":
    "/assets/aistudio/banner_bbd_amitabh_budget.jpg",
  "celeb-banner-sports":
    "/assets/aistudio/banner_bbd_tip_sheet.jpg",

  // Mid-Page Wide Promotional Banners
  "celeb-banner-mid-ethnic":
    "/assets/aistudio/banner_big_diwali_zest.jpg",
  "celeb-banner-mid-exchange":
    "/assets/aistudio/035760d7406c6b45.jpg",

  // Hero Carousel Slides (4 User-Uploaded Banners)
  "hero-slide-0":
    "/assets/aistudio/8cebee04fa48d48b_9425dd8c.jpg",
  "hero-slide-1":
    "/assets/aistudio/71e218c3b8dddb59.jpg",
  "hero-slide-2":
    "/assets/aistudio/035760d7406c6b45.jpg",
  "hero-slide-3":
    "/assets/aistudio/banner_bbd_starts_9th_oct.jpg",
  "hero-slide-4":
    "/assets/aistudio/banner_big_diwali_zest.jpg",
  "hero-slide-5":
    "/assets/aistudio/banner_bbd_sale_is_live_calendar.jpg"
};

// ================= PROMOTIONAL POSTERS (All 4 Full-Bleed Posters from User Uploads) =================
const DEFAULT_CELEBRITY_CAMPAIGNS = [
  {
    id: "celeb-1",
    slotKey: "celeb-banner-fashion",
    celebrityName: "Big Diwali Sale",
    star: "Big Diwali Sale",
    campaignTitle: "Celebrate Diwali in Style Now — Buy Now, Pay Later with ZestMoney",
    campaign: "Celebrate Diwali in Style Now — Buy Now, Pay Later with ZestMoney",
    subtitle: "8th - 13th Nov · Festive Fashion, Gadgets & Home Appliances Under ₹900",
    targetCategory: "Fashion",
    category: "Fashion",
    schedule: "Live Now — Big Diwali Sale",
    gradient: "linear-gradient(135deg, #ea580c 0%, #f59e0b 100%)",
    image: "/assets/aistudio/banner_big_diwali_zest.jpg",
    isFullPoster: true
  },
  {
    id: "celeb-2",
    slotKey: "celeb-banner-mobiles",
    celebrityName: "Big Billion Sale",
    star: "Big Billion Sale",
    campaignTitle: "Sale Is Live — Shop Your Essentials Now!",
    campaign: "Sale Is Live — Shop Your Essentials Now!",
    subtitle: "Started Now · Smartphones, Audio & Daily Essentials Slashed Under ₹900",
    targetCategory: "Mobiles",
    category: "Mobiles",
    schedule: "Live Now — Big Billion Sale",
    gradient: "linear-gradient(135deg, #d97706 0%, #f59e0b 100%)",
    image: "/assets/aistudio/banner_bbd_sale_is_live_calendar.jpg",
    isFullPoster: true
  },
  {
    id: "celeb-3",
    slotKey: "celeb-banner-electronics",
    celebrityName: "The Big Billion Days",
    star: "The Big Billion Days",
    campaignTitle: "Ab India Hoga Budget Se Mukt — 10th-14th October",
    campaign: "Ab India Hoga Budget Se Mukt — 10th-14th October",
    subtitle: "Powered by Mastercard · Exclusive HDFC Bank Partner Deals Under ₹900",
    targetCategory: "Appliances",
    category: "Appliances",
    schedule: "Live Now — Big Billion Days",
    gradient: "linear-gradient(135deg, #1e3a8a 0%, #2874f0 100%)",
    image: "/assets/aistudio/banner_bbd_amitabh_budget.jpg",
    isFullPoster: true
  },
  {
    id: "celeb-4",
    slotKey: "celeb-banner-sports",
    celebrityName: "The Big Billion Days",
    star: "The Big Billion Days",
    campaignTitle: "The Big Billion Days Tip Sheet! Top Fashion & Lifestyle Picks",
    campaign: "The Big Billion Days Tip Sheet! Top Fashion & Lifestyle Picks",
    subtitle: "Unlock Early Access & Extra Bank Discounts — Everything Under ₹900",
    targetCategory: "Fashion",
    category: "Fashion",
    schedule: "Live Now — Tip Sheet",
    gradient: "linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)",
    image: "/assets/aistudio/banner_bbd_tip_sheet.jpg",
    isFullPoster: true
  }
];

const DEFAULT_BANNERS = [
  {
    id: "ban-early-bird-tech-poster",
    slotKey: "hero-slide-0",
    tag: "EARLY BIRD DEALS",
    ambassador: "Big Billion Days",
    title: "Early Bird Deals Live Now — Grab Mega Discounts on Tech",
    offer: "From ₹199* (All Under ₹900)",
    desc: "10% Instant Discount with Axis Bank & ICICI Bank Cards · All Gadgets Under ₹900",
    image: "/assets/aistudio/8cebee04fa48d48b_9425dd8c.jpg",
    bg: "linear-gradient(135deg, #7e22ce 0%, #6d28d9 55%, #4f46e5 100%)",
    category: "Electronics",
    isFullPoster: true
  },
  {
    id: "ban-early-bird-puma-poster",
    slotKey: "hero-slide-1",
    tag: "EARLY BIRD DEALS",
    ambassador: "Big Billion Days",
    title: "Early Bird Deals Live Now — Powered by PUMA & mamaearth",
    offer: "From ₹149* (All Under ₹900)",
    desc: "10% Instant Discount with Axis Bank & ICICI Bank · Flipkart Axis Bank Credit Card",
    image: "/assets/aistudio/71e218c3b8dddb59.jpg",
    bg: "linear-gradient(135deg, #31109f 0%, #6d28d9 55%, #a855f7 100%)",
    category: "Beauty",
    isFullPoster: true
  },
  {
    id: "ban-smartphone-dest-poster",
    slotKey: "hero-slide-2",
    tag: "SALE STARTS 9TH OCT",
    ambassador: "Big Billion Days",
    title: "Yahan Kuch Bhi Ho Sakta Hai — India's Smartphone Destination",
    offer: "From ₹499* (All Under ₹900)",
    desc: "Flagship 5G Smartphones & Gadgets Slashed Under ₹900",
    image: "/assets/aistudio/035760d7406c6b45.jpg",
    bg: "linear-gradient(135deg, #581c87 0%, #7e22ce 55%, #a855f7 100%)",
    category: "Mobiles",
    isFullPoster: true
  },
  {
    id: "ban-starts-9th-oct-poster",
    slotKey: "hero-slide-3",
    tag: "THE BIG BILLION DAYS",
    ambassador: "Big Billion Days",
    title: "Starts on 9th Oct — Early Access on 8th Oct for Plus & BLACK Members",
    offer: "From ₹199* (All Under ₹900)",
    desc: "Early Access for Plus, BLACK & Flipkart Credit Card Members",
    image: "/assets/aistudio/banner_bbd_starts_9th_oct.jpg",
    bg: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
    category: "Mobiles",
    isFullPoster: true
  }
];

const DEFAULT_COUPONS = [
  { code: "FKFIRST", discountPercent: 10, description: "10% instant discount on your order" },
  { code: "BIGSAVE", discountPercent: 15, description: "15% extra savings on Flipkart Assured items" },
  { code: "SUPER90", discountPercent: 20, description: "20% VIP bonus discount at checkout" }
];

const DEFAULT_SETTINGS = {
  deliveryFee: 40,
  freeDeliveryThreshold: 499,
  packagingFee: 29,
  announcementText: "Big Bang Diwali Mega Slash: Every Product & Gadget across our Catalogue is now Slashed Under ₹900 (Up to 99% Off) + Free Express Delivery!"
};

// ================= QUOTA-SAFE CATALOGUE & STORAGE REPOSITORY =================
let runtimeProductsCache = null;

function isValidImageSource(src) {
  if (!src) return false;
  const s = String(src).trim();
  return (
    s.startsWith("https://") ||
    s.startsWith("http://") ||
    s.startsWith("data:image/") ||
    s.startsWith("/")
  );
}

const Store = {
  is90Migrated: function () {
    return false;
  },

  set90Migrated: function (flag) {
    localStorage.setItem("fk_price_migrated_90", flag ? "true" : "false");
  },

  getProducts: function () {
    if (runtimeProductsCache && runtimeProductsCache.length > 0) {
      return runtimeProductsCache;
    }
    // Migration v23: 10,000+ product catalogue with 1000% accurate unique product studio images and zero duplicates
    if (localStorage.getItem("fk_unique_catalog_v24_real_product_photos") !== "true") {
      localStorage.removeItem("fk_custom_products");
      localStorage.removeItem("fk_deleted_product_ids");
      localStorage.setItem("fk_unique_catalog_v24_real_product_photos", "true");
    }
    let customOverrides = [];
    let deletedIds = [];
    try {
      customOverrides = JSON.parse(localStorage.getItem("fk_custom_products") || "[]");
      deletedIds = JSON.parse(localStorage.getItem("fk_deleted_product_ids") || "[]");
    } catch (e) {
      customOverrides = [];
      deletedIds = [];
    }

    const overrideMap = new Map(customOverrides.map(p => [p.id, p]));
    const deletedSet = new Set(deletedIds);

    const baseList = DEFAULT_PRODUCTS.filter(p => !deletedSet.has(p.id)).map(p => {
      if (overrideMap.has(p.id)) {
        const ov = overrideMap.get(p.id);
        overrideMap.delete(p.id);
        return ov;
      }
      return p;
    });

    const newAdminItems = Array.from(overrideMap.values()).filter(p => !deletedSet.has(p.id));
    runtimeProductsCache = [...newAdminItems, ...baseList].map(p => {
      const hasLegacyStockUrl = !p.image || String(p.image).includes("images.unsplash.com") || String(p.image).startsWith("data:image/svg+xml");
      const safeImg = !hasLegacyStockUrl && isValidImageSource(p.image)
        ? p.image
        : getAccurateProductStudioImage(p, 0);

      const rawPrice = Number(p.price) || 499;
      // All products strictly under ₹900 (₹99 to ₹899 max)
      const slashedPrice = Math.min(899, Math.max(99, Math.round(rawPrice)));
      const rawOriginal = Number(p.originalPrice) || Math.round(slashedPrice * 3.5);
      const originalPrice = Math.max(slashedPrice + 500, rawOriginal);
      const discountPercentage = Math.min(99, Math.max(p.discountPercentage || 25, Math.round(((originalPrice - slashedPrice) / originalPrice) * 100)));

      return {
        ...p,
        image: safeImg,
        price: slashedPrice,
        referenceSellingPrice: slashedPrice,
        originalPrice: originalPrice,
        discountPercentage: discountPercentage
      };
    });
    return runtimeProductsCache;
  },

  saveProducts: function (prods) {
    runtimeProductsCache = prods;
    // Persist custom/modified items compactly to avoid localStorage quota issues
    const defaultMap = new Map(DEFAULT_PRODUCTS.map(dp => [dp.id, dp]));
    const modifiedOrAdded = prods.filter(p => {
      const def = defaultMap.get(p.id);
      if (!def) return true;
      return (
        def.price !== p.price ||
        def.stock !== p.stock ||
        def.name !== p.name ||
        def.image !== p.image
      );
    }).slice(0, 250);
    try {
      localStorage.setItem("fk_custom_products", JSON.stringify(modifiedOrAdded));
    } catch (e) {}
    this.syncToServer({ customProducts: modifiedOrAdded });
  },

  resetToDefault: function () {
    localStorage.removeItem("fk_custom_products");
    localStorage.removeItem("fk_deleted_product_ids");
    localStorage.setItem("fk_price_migrated_90", "true");
    runtimeProductsCache = [...DEFAULT_PRODUCTS];
    this.syncToServer({ customProducts: [], priceMigrated90: true });
    return runtimeProductsCache;
  },

  getCart: function () {
    let saved = localStorage.getItem("fk_cart");
    const products = this.getProducts();

    // Seed 3 default Flipkart items in the cart on first visit so the Cart page is ready to inspect immediately
    if (!saved && localStorage.getItem("fk_cart_seeded_v9") !== "true") {
      const seedIds = ["prod-oppo-reno16c", "prod-moto-tws-anc", "prod-smart-band-gold"];
      const seededItems = seedIds
        .map(id => products.find(p => p.id === id))
        .filter(Boolean)
        .map(p => ({
          id: p.id,
          name: p.name,
          price: p.price,
          referenceSellingPrice: p.referenceSellingPrice,
          originalPrice: p.originalPrice,
          discountPercentage: p.discountPercentage,
          image: p.image,
          category: p.category,
          brand: p.brand,
          quantity: 1
        }));
      if (seededItems.length > 0) {
        localStorage.setItem("fk_cart", JSON.stringify(seededItems));
        localStorage.setItem("fk_cart_seeded_v9", "true");
        saved = JSON.stringify(seededItems);
      }
    }

    if (!saved) return [];
    try {
      const cart = JSON.parse(saved);
      return cart.map(item => {
        const latest = products.find(p => p.id === item.id);
        if (latest) {
          return {
            ...item,
            name: latest.name,
            price: latest.price,
            referenceSellingPrice: latest.referenceSellingPrice,
            originalPrice: latest.originalPrice,
            discountPercentage: latest.discountPercentage,
            image: latest.image,
            category: latest.category,
            brand: latest.brand
          };
        }
        return item;
      });
    } catch (e) {
      return [];
    }
  },

  saveCart: function (cart) {
    localStorage.setItem("fk_cart", JSON.stringify(cart));
    localStorage.setItem("fk_cart_seeded_v9", "true");
    this.updateCounters();
  },

  getSavedForLater: function () {
    try {
      return JSON.parse(localStorage.getItem("fk_saved_for_later") || "[]");
    } catch (e) {
      return [];
    }
  },

  saveSavedForLater: function (list) {
    localStorage.setItem("fk_saved_for_later", JSON.stringify(list));
  },

  getWishlist: function () {
    const saved = localStorage.getItem("fk_wishlist");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    const defaults = ["prod-s23", "prod-hp", "prod-boat550", "prod-nike"];
    localStorage.setItem("fk_wishlist", JSON.stringify(defaults));
    return defaults;
  },

  saveWishlist: function (wl) {
    localStorage.setItem("fk_wishlist", JSON.stringify(wl));
    this.updateCounters();
  },

  getCompareList: function () {
    const saved = localStorage.getItem("fk_compare");
    return saved ? JSON.parse(saved) : [];
  },

  saveCompareList: function (list) {
    localStorage.setItem("fk_compare", JSON.stringify(list));
    this.updateCounters();
    renderCompareTray();
  },

  getRecentlyViewed: function () {
    const saved = localStorage.getItem("fk_recently_viewed");
    return saved ? JSON.parse(saved) : [];
  },

  addRecentlyViewed: function (productId) {
    let list = this.getRecentlyViewed().filter(id => id !== productId);
    list.unshift(productId);
    list = list.slice(0, 8);
    localStorage.setItem("fk_recently_viewed", JSON.stringify(list));
  },

  getOrders: function () {
    const saved = localStorage.getItem("fk_orders_v3");
    if (!saved) {
      const defaultOrders = [
        {
          id: "OD9281728190",
          date: "10 Oct 2026",
          deliveredDate: "Delivered on Oct 12",
          status: "Delivered",
          paymentMode: "UPI",
          items: [
            {
              id: "prod-boat550",
              name: "boAt Rockerz 550 Over-Ear Wireless Bluetooth Headphones",
              price: 179.9,
              referenceSellingPrice: 1799,
              quantity: 1,
              image: "https://ts1.mm.bing.net/th?id=OIP.HuvLEfz_XZXC_OH5vvocBAHaHa&pid=15.1&r=order-boat550"
            }
          ],
          total: 179.9,
          customer: "Priya Sharma",
          customerEmail: "priya.sharma@flipkartplus.in",
          address: "Priya Sharma, Flat 402, Sunshine Residency, Banjara Hills, Hyderabad, 500081"
        },
        {
          id: "OD8472619044",
          date: "25 Oct 2026",
          deliveredDate: "Delivered on Oct 28",
          status: "Delivered",
          paymentMode: "UPI",
          items: [
            {
              id: "prod-s23",
              name: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256 GB)",
              price: 899,
              referenceSellingPrice: 134999,
              quantity: 1,
              image: "https://ts1.mm.bing.net/th?id=OIP.we0h6XUm67ZKsK2nHuGk8gHaHa&pid=15.1&r=order-s24u"
            }
          ],
          total: 899,
          customer: "Priya Sharma",
          customerEmail: "priya.sharma@flipkartplus.in",
          address: "Priya Sharma, Flat 402, Sunshine Residency, Banjara Hills, Hyderabad, 500081"
        }
      ];
      localStorage.setItem("fk_orders_v3", JSON.stringify(defaultOrders));
      return defaultOrders;
    }
    try {
      return JSON.parse(saved);
    } catch (e) {
      return [];
    }
  },

  saveOrders: function (orders) {
    localStorage.setItem("fk_orders_v3", JSON.stringify(orders));
    this.syncToServer({ orders });
  },

  getCoupons: function () {
    const saved = localStorage.getItem("fk_coupons");
    return saved ? JSON.parse(saved) : DEFAULT_COUPONS;
  },

  saveCoupons: function (coupons) {
    localStorage.setItem("fk_coupons", JSON.stringify(coupons));
    this.syncToServer({ coupons });
  },

  getBanners: function () {
    const saved = localStorage.getItem("fk_banners_v8_all8");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {}
    }
    return DEFAULT_BANNERS;
  },

  saveBanners: function (banners) {
    try {
      localStorage.setItem("fk_banners_v8_all8", JSON.stringify(banners));
    } catch (e) {}
    this.syncToServer({ banners });
  },

  getCelebrityCampaigns: function () {
    const saved = localStorage.getItem("fk_celebrity_campaigns_v8_all8");
    let rawList = DEFAULT_CELEBRITY_CAMPAIGNS;
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          rawList = parsed;
        }
      } catch (e) {}
    }
    return rawList.map(c => ({
      ...c,
      celebrityName: (c.celebrityName || c.star || "Flipkart Promo").split("—")[0].split("·")[0].trim(),
      campaignTitle: c.campaignTitle || c.campaign || "Big Billion Days Collection",
      subtitle: c.subtitle || "Exclusive Festive Collection — All Under ₹900",
      targetCategory: c.targetCategory || c.category || "all",
      gradient: c.gradient || "linear-gradient(135deg, #1e3a8a 0%, #2874f0 100%)"
    }));
  },

  saveCelebrityCampaigns: function (campaigns) {
    try {
      localStorage.setItem("fk_celebrity_campaigns_v8_all8", JSON.stringify(campaigns));
    } catch (e) {}
    this.syncToServer({ celebrityCampaigns: campaigns });
  },

  getSettings: function () {
    const saved = localStorage.getItem("fk_settings");
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  },

  saveSettings: function (settings) {
    localStorage.setItem("fk_settings", JSON.stringify(settings));
    this.syncToServer({ settings });
  },

  getSearchHistory: function () {
    const saved = localStorage.getItem("fk_search_history");
    return saved ? JSON.parse(saved) : ["iPhone 16 Pro Max", "Samsung Galaxy S24 Ultra", "Sony Bravia 4K TV", "MacBook Air M3", "Nike Running Shoes"];
  },

  addSearchHistory: function (term) {
    if (!term || !term.trim()) return;
    const clean = term.trim();
    let list = this.getSearchHistory().filter(t => t.toLowerCase() !== clean.toLowerCase());
    list.unshift(clean);
    list = list.slice(0, 8);
    localStorage.setItem("fk_search_history", JSON.stringify(list));
  },

  getSavedLists: function () {
    const saved = localStorage.getItem("fk_saved_lists");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: "list-home",
            name: "Festival Home Upgrade List",
            created: "Today",
            productIds: ["prod-iph16pm", "prod-lg-oled", "prod-dyson-v15"]
          },
          {
            id: "list-monthly",
            name: "Monthly Grocery & Essentials",
            created: "Yesterday",
            productIds: ["prod-tata-tea", "prod-surf-excel"]
          }
        ];
  },

  saveSavedLists: function (lists) {
    localStorage.setItem("fk_saved_lists", JSON.stringify(lists));
  },

  getSuperCoins: function () {
    const saved = localStorage.getItem("fk_supercoins");
    return saved ? Number(saved) : 450;
  },

  addSuperCoins: function (delta) {
    const updated = Math.max(0, this.getSuperCoins() + Number(delta || 0));
    localStorage.setItem("fk_supercoins", String(updated));
    this.updateCounters();
    return updated;
  },

  getGiftCards: function () {
    const saved = localStorage.getItem("fk_gift_cards");
    return saved
      ? JSON.parse(saved)
      : [
          { code: "FKGIFT500", balance: 500, expiry: "31 Dec 2027" },
          { code: "FKFESTIVAL1000", balance: 1000, expiry: "31 Dec 2027" }
        ];
  },

  saveGiftCards: function (cards) {
    localStorage.setItem("fk_gift_cards", JSON.stringify(cards));
  },

  getAlerts: function () {
    const saved = localStorage.getItem("fk_user_alerts");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: "alt-1",
            type: "Promo",
            title: "Big Billion Days — Flat 90% Price Reduction Live!",
            message: "All 1,000+ catalogue products are currently available at 90% off reference selling prices.",
            date: "Today"
          }
        ];
  },

  addAlert: function (alertObj) {
    const alerts = this.getAlerts();
    alerts.unshift({ id: "alt-" + Date.now(), date: "Just now", ...alertObj });
    localStorage.setItem("fk_user_alerts", JSON.stringify(alerts));
  },

  getReviews: function (productId) {
    const all = JSON.parse(localStorage.getItem("fk_reviews") || "{}");
    if (all[productId] && Array.isArray(all[productId]) && all[productId].length > 0) {
      return all[productId];
    }
    const seedPool = [
      {
        author: "Arjun Mehta",
        city: "Bengaluru",
        rating: 5,
        title: "Unbelievable 92% Festival Deal & Express Ekart Delivery!",
        comment: "Delivered within 24 hours in factory-sealed Flipkart Assured packaging with official GST tax invoice. Performance and build quality are top-notch!",
        date: "2 days ago",
        helpful: 42,
        verified: true
      },
      {
        author: "Sneha Nair",
        city: "Mumbai",
        rating: 5,
        title: "100% Authentic & Best Price in India",
        comment: "Verified serial number on the brand's official portal. Super smooth checkout and earned bonus SuperCoins on this order.",
        date: "4 days ago",
        helpful: 29,
        verified: true
      },
      {
        author: "Vikramaditya Rao",
        city: "Hyderabad",
        rating: 4,
        title: "Great Value for Money during Big Bang Diwali",
        comment: "Matches every specification listed on the page. Open-box delivery by Ekart wishmaster gave complete peace of mind.",
        date: "1 week ago",
        helpful: 18,
        verified: true
      }
    ];
    return seedPool;
  },

  addReview: function (productId, review) {
    const all = JSON.parse(localStorage.getItem("fk_reviews") || "{}");
    const list = this.getReviews(productId);
    list.unshift(review);
    all[productId] = list;
    localStorage.setItem("fk_reviews", JSON.stringify(all));
    this.syncToServer({ reviews: all });
  },

  getQA: function (productId) {
    const all = JSON.parse(localStorage.getItem("fk_qa") || "{}");
    if (all[productId]) return all[productId];
    return [
      {
        q: "Does this come with official manufacturer warranty and GST invoice?",
        a: "Yes, 100% genuine product with brand warranty and downloadable GST tax invoice in My Orders."
      },
      {
        q: "Is 7-day doorstep replacement available for this item?",
        a: "Yes, Flipkart Assured 7-day replacement and instant refund processing are included."
      }
    ];
  },

  addQA: function (productId, qaItem) {
    const all = JSON.parse(localStorage.getItem("fk_qa") || "{}");
    const list = this.getQA(productId);
    list.unshift(qaItem);
    all[productId] = list;
    localStorage.setItem("fk_qa", JSON.stringify(all));
    this.syncToServer({ qa: all });
  },

  syncToServer: function (payload) {
    fetch("/api/store/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).catch(() => {});
  },

  updateCounters: function () {
    const cart = this.getCart();
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    document.querySelectorAll(".cart-count, #bnav-cart-count").forEach(b => (b.textContent = totalCount));

    const wishlist = this.getWishlist();
    document.querySelectorAll(".wishlist-count, .wishlist-count-inline").forEach(b => (b.textContent = wishlist.length));

    const compare = this.getCompareList();
    document.querySelectorAll(".compare-count-inline, #compare-tray-count").forEach(b => (b.textContent = compare.length));

    const coins = this.getSuperCoins();
    const coinBadge = document.getElementById("supercoins-balance-badge");
    if (coinBadge) coinBadge.textContent = coins;
  }
};

// ================= AUTHENTICATION STATE & CUSTOMER / ADMIN FLOWS =================
let currentCustomer = null;
let customerToken = localStorage.getItem("fk_customer_token") || null;
let adminSessionToken = sessionStorage.getItem("fk_admin_token") || null;

function loadSavedCustomerSession() {
  const savedUser = localStorage.getItem("fk_current_user");
  if (savedUser) {
    try {
      currentCustomer = JSON.parse(savedUser);
    } catch (e) {
      currentCustomer = null;
    }
  }
  updateHeaderAuthUI();
}

function getAccountHolderName() {
  if (
    currentCustomer &&
    currentCustomer.name &&
    currentCustomer.name.trim() &&
    currentCustomer.name.trim().toLowerCase() !== "js"
  ) {
    return currentCustomer.name.trim();
  }
  const savedHolder = localStorage.getItem("fk_registered_holder_name");
  if (savedHolder && savedHolder.trim() && savedHolder.trim().toLowerCase() !== "js") {
    return savedHolder.trim();
  }
  return "Priya Sharma";
}

function setAccountHolderName(nameStr) {
  if (!nameStr || !nameStr.trim()) return;
  const cleanName = nameStr.trim();
  localStorage.setItem("fk_registered_holder_name", cleanName);
  if (currentCustomer) {
    currentCustomer.name = cleanName;
    localStorage.setItem("fk_current_user", JSON.stringify(currentCustomer));
  }
}

function getAccountHolderInitials(nameStr) {
  const clean = (nameStr || getAccountHolderName() || "Priya Sharma").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
}

function updateHeaderAuthUI() {
  const loginBtn = document.getElementById("header-login-btn");
  const guestStrip = document.getElementById("dropdown-guest-strip");
  const authStrip = document.getElementById("dropdown-auth-strip");
  const greeting = document.getElementById("dropdown-user-greeting");
  const logoutBtn = document.getElementById("dropdown-logout-btn");
  const checkoutUser = document.getElementById("checkout-user-summary");

  const holderName = getAccountHolderName();
  const initials = getAccountHolderInitials(holderName);
  const accNameEl = document.getElementById("account-sidebar-name");
  const accInitEl = document.getElementById("account-avatar-initials");
  if (accNameEl) accNameEl.textContent = holderName;
  if (accInitEl) accInitEl.textContent = initials;

  if (currentCustomer && currentCustomer.name && currentCustomer.name !== "Priya Sharma") {
    const firstName = currentCustomer.name.split(" ")[0];
    if (loginBtn) {
      loginBtn.innerHTML = `<i class="far fa-user"></i> <span class="fk-login-label-text">${firstName}</span>`;
      loginBtn.onclick = () => openAccountPage("profile");
    }
    if (guestStrip) guestStrip.style.display = "none";
    if (authStrip) authStrip.style.display = "flex";
    if (greeting) greeting.textContent = `Hello, ${currentCustomer.name}`;
    if (logoutBtn) logoutBtn.style.display = "flex";
    if (checkoutUser) checkoutUser.textContent = `${currentCustomer.name} (+91 ${currentCustomer.mobile || "9876543210"})`;
  } else {
    if (loginBtn) {
      loginBtn.innerHTML = `<i class="far fa-user"></i> <span class="fk-login-label-text">Login</span>`;
      loginBtn.onclick = () => openLoginPage();
    }
    if (guestStrip) guestStrip.style.display = "flex";
    if (authStrip) authStrip.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "none";
    if (checkoutUser) checkoutUser.textContent = `${holderName} (Flipkart Plus Member)`;
  }
}

let loginPageOtpPending = false;

function openLoginPage() {
  loginPageOtpPending = false;
  const otpBox = document.getElementById("fk-page-otp-verify-box");
  const feedbackEl = document.getElementById("fk-page-login-feedback");
  const submitBtn = document.getElementById("fk-page-request-otp-btn");
  const holderInput = document.getElementById("fk-page-holder-name");
  const idInput = document.getElementById("fk-page-identifier");
  const otpCodeInput = document.getElementById("fk-page-otp-code");

  // Ensure form is completely blank when opened (no auto-filled name or OTP)
  if (otpBox) otpBox.style.display = "none";
  if (feedbackEl) feedbackEl.style.display = "none";
  if (submitBtn) submitBtn.textContent = "Request OTP";
  if (holderInput) holderInput.value = "";
  if (idInput) idInput.value = "";
  if (otpCodeInput) otpCodeInput.value = "";

  showPage("login-page-view");
}

function handleFullscreenRequestOTP(e) {
  e.preventDefault();
  const holderInput = document.getElementById("fk-page-holder-name");
  const idInput = document.getElementById("fk-page-identifier");
  const otpBox = document.getElementById("fk-page-otp-verify-box");
  const otpCodeInput = document.getElementById("fk-page-otp-code");
  const submitBtn = document.getElementById("fk-page-request-otp-btn");
  const feedbackEl = document.getElementById("fk-page-login-feedback");

  const identifier = idInput ? idInput.value.trim() : "";
  const rawHolderName =
    holderInput && holderInput.value.trim()
      ? holderInput.value.trim()
      : identifier.includes("@")
        ? identifier.split("@")[0].replace(/[._]/g, " ")
        : getAccountHolderName();

  if (!identifier) {
    if (feedbackEl) {
      feedbackEl.style.display = "block";
      feedbackEl.style.background = "#fef2f2";
      feedbackEl.style.border = "1px solid #fecaca";
      feedbackEl.style.color = "#dc2626";
      feedbackEl.textContent = "Please enter a valid Email ID or 10-digit Mobile number.";
    }
    return;
  }

  if (!loginPageOtpPending) {
    loginPageOtpPending = true;
    if (otpBox) otpBox.style.display = "block";
    if (otpCodeInput) {
      otpCodeInput.value = "";
      otpCodeInput.focus();
    }
    if (submitBtn) submitBtn.textContent = "Verify OTP & Continue";
    if (feedbackEl) {
      feedbackEl.style.display = "block";
      feedbackEl.style.background = "#eff6ff";
      feedbackEl.style.border = "1px solid #bfdbfe";
      feedbackEl.style.color = "#1d4ed8";
      feedbackEl.innerHTML = `<i class="fas fa-sms"></i> Verification OTP sent to <strong>${identifier}</strong>. Please enter the 6-digit OTP to continue.`;
    }
    showToast(`Verification OTP sent to ${identifier}`);
    return;
  }

  const enteredOtp = otpCodeInput ? otpCodeInput.value.trim() : "";
  if (!enteredOtp || enteredOtp.length < 4) {
    if (feedbackEl) {
      feedbackEl.style.display = "block";
      feedbackEl.style.background = "#fef2f2";
      feedbackEl.style.border = "1px solid #fecaca";
      feedbackEl.style.color = "#dc2626";
      feedbackEl.textContent = "Please enter the 6-digit OTP sent to your mobile/email.";
    }
    return;
  }

  // Complete OTP Verification & Sync Registration Name across Account, Cart, and Header
  const isEmail = identifier.includes("@");
  const mobileNum = !isEmail && /^\d{10}$/.test(identifier.replace(/\D/g, "")) ? identifier.replace(/\D/g, "") : "9876543210";
  const emailAddr = isEmail ? identifier : `${rawHolderName.toLowerCase().replace(/[^a-z0-9]/g, ".")}@flipkartplus.in`;

  currentCustomer = {
    id: "cust-" + Date.now(),
    name: rawHolderName,
    email: emailAddr,
    mobile: mobileNum,
    addresses: getSavedAddressesList()
  };
  customerToken = "fk-otp-token-" + Date.now();
  setAccountHolderName(rawHolderName);
  localStorage.setItem("fk_customer_token", customerToken);
  localStorage.setItem("fk_current_user", JSON.stringify(currentCustomer));

  loginPageOtpPending = false;
  updateHeaderAuthUI();
  renderCartPage();
  openAccountPage("profile");
  showToast(`Welcome to Flipkart Plus, ${rawHolderName}!`);
}

function openAuthModal(mode = "login") {
  const modal = document.getElementById("login-modal");
  if (!modal) return;
  modal.style.display = "flex";
  switchAuthMode(mode);
}

function closeAuthModal() {
  const modal = document.getElementById("login-modal");
  if (modal) modal.style.display = "none";
}

function switchAuthMode(mode) {
  const loginForm = document.getElementById("customer-login-form");
  const regForm = document.getElementById("customer-register-form");
  const forgotForm = document.getElementById("customer-forgot-form");
  const titleEl = document.getElementById("auth-left-title");
  const descEl = document.getElementById("auth-left-desc");
  const feedback = document.getElementById("auth-feedback-box");

  if (feedback) feedback.style.display = "none";
  if (loginForm) loginForm.style.display = mode === "login" ? "block" : "none";
  if (regForm) regForm.style.display = mode === "register" ? "block" : "none";
  if (forgotForm) forgotForm.style.display = mode === "forgot" ? "block" : "none";

  if (mode === "login") {
    if (titleEl) titleEl.textContent = "Login";
    if (descEl) descEl.textContent = "Get access to your Orders, Wishlist and Recommendations";
  } else if (mode === "register") {
    if (titleEl) titleEl.textContent = "Looks like you're new here!";
    if (descEl) descEl.textContent = "Sign up with your email and mobile number to get started";
  } else if (mode === "forgot") {
    if (titleEl) titleEl.textContent = "Reset Password";
    if (descEl) descEl.textContent = "Verify your registered Email and Mobile number to set a new password";
  }
}

function showAuthFeedback(msg, isError = true) {
  const box = document.getElementById("auth-feedback-box");
  if (!box) return;
  box.style.display = "block";
  box.style.background = isError ? "#fef2f2" : "#f0fdf4";
  box.style.border = isError ? "1px solid #fecaca" : "1px solid #bbf7d0";
  box.style.color = isError ? "#dc2626" : "#15803d";
  box.textContent = msg;
}

function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === "password") {
    input.type = "text";
    if (btnEl) btnEl.innerHTML = '<i class="far fa-eye-slash"></i>';
  } else {
    input.type = "password";
    if (btnEl) btnEl.innerHTML = '<i class="far fa-eye"></i>';
  }
}

async function handleCustomerLoginSubmit(e) {
  e.preventDefault();
  const identifier = document.getElementById("login-identifier").value.trim();
  const password = document.getElementById("login-password").value;
  const submitBtn = document.getElementById("login-submit-btn");

  if (!identifier || !password) {
    showAuthFeedback("Please enter both Email/Mobile and Password.");
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying Credentials...';
  }

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password })
    });
    const data = await res.json();
    if (!res.ok) {
      showAuthFeedback(data.error || "Login failed. Please check your credentials.");
    } else {
      customerToken = data.token;
      currentCustomer = data.user;
      if (currentCustomer && currentCustomer.name) {
        setAccountHolderName(currentCustomer.name);
      }
      localStorage.setItem("fk_customer_token", customerToken);
      localStorage.setItem("fk_current_user", JSON.stringify(currentCustomer));
      updateHeaderAuthUI();
      closeAuthModal();
      openAccountPage("profile");
      showToast(`Welcome back, ${currentCustomer.name}!`);
    }
  } catch (err) {
    showAuthFeedback("Network error while verifying credentials. Please try again.");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = "<span>Login Securely</span>";
    }
  }
}

async function handleCustomerRegisterSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const mobile = document.getElementById("reg-mobile").value.trim();
  const password = document.getElementById("reg-password").value;
  const confirmPassword = document.getElementById("reg-confirm-password").value;
  const submitBtn = document.getElementById("reg-submit-btn");

  if (password !== confirmPassword) {
    showAuthFeedback("Passwords do not match. Please re-enter carefully.");
    return;
  }
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    showAuthFeedback("Please enter a valid 10-digit Indian mobile number starting with 6-9.");
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
  }

  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, mobile, password })
    });
    const data = await res.json();
    if (!res.ok) {
      showAuthFeedback(data.error || "Registration failed.");
    } else {
      customerToken = data.token;
      currentCustomer = data.user;
      setAccountHolderName(name);
      localStorage.setItem("fk_customer_token", customerToken);
      localStorage.setItem("fk_current_user", JSON.stringify(currentCustomer));
      updateHeaderAuthUI();
      closeAuthModal();
      openAccountPage("profile");
      showToast(`Account created! Welcome to Flipkart, ${currentCustomer.name}!`);
    }
  } catch (err) {
    showAuthFeedback("Error connecting to registration server.");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = "<span>Create Flipkart Account</span>";
    }
  }
}

async function handlePasswordResetSubmit(e) {
  e.preventDefault();
  const email = document.getElementById("reset-email").value.trim();
  const mobile = document.getElementById("reset-mobile").value.trim();
  const newPassword = document.getElementById("reset-new-password").value;
  const submitBtn = document.getElementById("reset-submit-btn");

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Resetting Password...';
  }

  try {
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, mobile, newPassword })
    });
    const data = await res.json();
    if (!res.ok) {
      showAuthFeedback(data.error || "Could not verify account details.");
    } else {
      showAuthFeedback(data.message || "Password updated! Please log in.", false);
      setTimeout(() => switchAuthMode("login"), 1400);
    }
  } catch (err) {
    showAuthFeedback("Error resetting password.");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = "<span>Verify & Reset Password</span>";
    }
  }
}

function handleCustomerLogout() {
  if (customerToken) {
    fetch("/api/auth/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${customerToken}` }
    }).catch(() => {});
  }
  customerToken = null;
  currentCustomer = null;
  localStorage.removeItem("fk_customer_token");
  localStorage.removeItem("fk_current_user");
  updateHeaderAuthUI();
  openLoginPage();
  showToast("You have been logged out safely. Sign in anytime.");
}

// ================= DISCREET ADMIN AUTHENTICATION & RBAC =================
function openDiscreetAdminAuth() {
  if (adminSessionToken) {
    openAdminDashboard();
    return;
  }
  const modal = document.getElementById("admin-auth-modal");
  const errBox = document.getElementById("admin-auth-error");
  const passInput = document.getElementById("admin-login-password");
  if (errBox) errBox.style.display = "none";
  if (passInput) passInput.value = "";
  if (modal) modal.style.display = "flex";
}

async function handleAdminLoginSubmit(e) {
  e.preventDefault();
  const password = document.getElementById("admin-login-password").value;
  const errBox = document.getElementById("admin-auth-error");
  const btn = document.getElementById("admin-login-submit-btn");

  if (errBox) errBox.style.display = "none";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Verifying with Server...";
  }

  try {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    const data = await res.json();
    if (!res.ok) {
      if (errBox) {
        errBox.style.display = "block";
        errBox.textContent = data.error || "Invalid administrator credentials.";
      }
    } else {
      adminSessionToken = data.token;
      sessionStorage.setItem("fk_admin_token", adminSessionToken);
      const warnEl = document.getElementById("admin-password-warning");
      if (warnEl) warnEl.style.display = "none";
      document.getElementById("admin-auth-modal").style.display = "none";
      openAdminDashboard();
      showToast("Administrator session unlocked.");
    }
  } catch (err) {
    if (errBox) {
      errBox.style.display = "block";
      errBox.textContent = "Server verification error. Try again.";
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Verify & Unlock Console";
    }
  }
}

function handleAdminLogout() {
  adminSessionToken = null;
  sessionStorage.removeItem("fk_admin_token");
  showPage("home");
  showToast("Administrator session locked.");
}

// ================= HERO BANNER SLIDER & PROMO POSTERS CONTROLLER =================
let heroSlideTimer = null;
let currentSlideIndex = 0;

function isBannerFullPosterMode(item) {
  if (!item) return false;
  if (typeof item.isFullPoster === "boolean") return item.isFullPoster;
  const img = String(item.image || "");
  return img.startsWith("data:image/") || img.startsWith("/assets/aistudio/");
}

function renderHeroBanners() {
  const container = document.getElementById("hero-slider-slides");
  if (!container) return;
  const banners = Store.getBanners();

  container.innerHTML = banners
    .map((b, idx) => {
      const slotKey = b.slotKey || `hero-slide-${idx}`;
      const cat = b.category || "all";
      const fullPoster = isBannerFullPosterMode(b);

      if (fullPoster) {
        return `
    <div class="fk-diwali-slide fk-full-poster-slide slide ${idx === 0 ? "active" : ""}" onclick="openCategoryPage('${cat}')">
      <img
        id="hero-slide-${idx}"
        data-banner-slot="${slotKey}"
        src="${b.image}"
        alt="${escapeHTML(b.title || b.tag || "Flipkart Promotional Banner")}"
        class="fk-full-banner-poster-img"
        onerror="handleImageError(this, '${cat}')"
      />
    </div>
  `;
      }

      return `
    <div class="fk-diwali-slide slide ${idx === 0 ? "active" : ""}" style="background: ${b.bg || "linear-gradient(135deg, #c2410c, #ea580c, #f59e0b)"};" onclick="openCategoryPage('${cat}')">
      <div class="fk-diwali-slide-top">
        <div class="fk-diwali-slide-left">
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <div class="fk-big-bang-badge">BIG<br>BANG<br>DIWALI</div>
            ${b.ambassador ? `<span class="fk-hero-ambassador-tag"><i class="fas fa-star"></i> ${escapeHTML(b.ambassador)}</span>` : ""}
          </div>
          <div class="fk-diwali-slide-title">${escapeHTML(b.title || "Festive Blockbusters")}</div>
          <div class="fk-diwali-slide-offer">${escapeHTML(b.offer || "All Under ₹900*")}</div>
          <div class="fk-diwali-slide-sub">${escapeHTML(b.desc || "Top Brand Deals Slashed Under ₹900")}</div>
          <span class="fk-diwali-slide-cta">Explore Collection <i class="fas fa-arrow-right" style="font-size: 11px;"></i></span>
        </div>
        <div class="fk-diwali-slide-right">
          <div class="fk-hero-celeb-composite">
            <img
              id="hero-slide-${idx}"
              data-banner-slot="${slotKey}"
              src="${b.image}"
              alt="${escapeHTML(b.ambassador || b.title || "Banner")}"
              class="fk-hero-celeb-portrait"
              onerror="handleImageError(this, '${cat}')"
            />
          </div>
        </div>
      </div>
      <!-- Bank Instant Discount Strip -->
      <div class="fk-sbi-bank-strip">
        <div class="fk-sbi-part">
          <span class="fk-sbi-logo"><i class="fas fa-circle" style="font-size: 9px;"></i> AXIS / ICICI</span>
          <div class="fk-sbi-text">
            <strong>10% Instant Discount*</strong>
            <span>on Debit/Credit Cards &amp; EMI</span>
          </div>
        </div>
        <div class="fk-sbi-divider"></div>
        <div class="fk-sbi-part">
          <span class="fk-sbi-logo" style="color: #1d4ed8;"><i class="fas fa-credit-card"></i></span>
          <div class="fk-sbi-text">
            <strong>10% Savings*</strong>
            <span>Flipkart Axis Bank Credit Card</span>
          </div>
        </div>
      </div>
    </div>
  `;
    })
    .join("");

  const dotsWrap = document.getElementById("fk-hero-dots");
  if (dotsWrap) {
    const totalDots = Math.max(banners.length, 4);
    dotsWrap.innerHTML = Array.from({ length: totalDots })
      .map((_, i) => `<span class="fk-dot ${i === 0 ? "active" : ""}" onclick="jumpToHeroSlide(${i % banners.length})"></span>`)
      .join("");
  }

  currentSlideIndex = 0;
}

function renderCelebrityPromoBanners() {
  const grid = document.getElementById("fk-celeb-banners-grid") || document.querySelector(".fk-celeb-banners-2x2-grid");
  if (!grid) return;
  const campaigns = Store.getCelebrityCampaigns();
  if (!campaigns || campaigns.length === 0) return;

  grid.innerHTML = campaigns
    .map((c, idx) => {
      const cat = c.targetCategory || c.category || "all";
      const slotKey = c.slotKey || `celeb-poster-${idx}`;
      const fullPoster = isBannerFullPosterMode(c);
      const starName = c.celebrityName || c.star || "Flipkart Exclusive";
      const title = c.campaignTitle || c.campaign || "Big Billion Days Deals";
      const sub = c.subtitle || "All Products Slashed Under ₹900";

      if (fullPoster) {
        return `
      <article class="fk-celeb-banner-card fk-full-poster-card" onclick="openCategoryPage('${cat}')">
        <img
          id="${slotKey}"
          data-banner-slot="${slotKey}"
          src="${c.image}"
          alt="${escapeHTML(title)}"
          class="fk-full-banner-poster-img"
          onerror="handleImageError(this, '${cat}')"
        />
      </article>
    `;
      }

      return `
      <article class="fk-celeb-banner-card" style="background: ${c.gradient || "linear-gradient(135deg, #1e3a8a 0%, #2874f0 100%)"};" onclick="openCategoryPage('${cat}')">
        <div class="fk-celeb-card-copy">
          <span class="fk-celeb-star-tag"><i class="fas fa-star"></i> ${escapeHTML(starName)}</span>
          <h4 class="fk-celeb-card-headline">${escapeHTML(title)}</h4>
          <div class="fk-celeb-card-price-pill">All Under ₹900*</div>
          <p class="fk-celeb-card-sub">${escapeHTML(sub)}</p>
          <span class="fk-celeb-card-cta">Shop ${escapeHTML(cat)} <i class="fas fa-arrow-right"></i></span>
        </div>
        <div class="fk-celeb-card-visual">
          <img
            id="${slotKey}"
            data-banner-slot="${slotKey}"
            src="${c.image}"
            alt="${escapeHTML(starName)}"
            class="fk-celeb-portrait-img"
            onerror="handleImageError(this, '${cat}')"
          />
        </div>
      </article>
    `;
    })
    .join("");
}

function jumpToHeroSlide(index) {
  const slides = document.querySelectorAll("#hero-slider-slides .slide");
  const dots = document.querySelectorAll("#fk-hero-dots .fk-dot");
  if (!slides || slides.length === 0) return;
  slides.forEach(s => s.classList.remove("active"));
  currentSlideIndex = (index + slides.length) % slides.length;
  slides[currentSlideIndex].classList.add("active");
  if (dots && dots.length > 0) {
    dots.forEach((d, idx) => d.classList.toggle("active", idx === currentSlideIndex));
  }
}

function initHeroSlider() {
  renderHeroBanners();
  const prevBtn = document.getElementById("hero-prev-btn");
  const nextBtn = document.getElementById("hero-next-btn");

  function showSlide(n) {
    jumpToHeroSlide(n);
  }

  if (nextBtn) {
    nextBtn.onclick = function (e) {
      e.stopPropagation();
      showSlide(currentSlideIndex + 1);
    };
  }
  if (prevBtn) {
    prevBtn.onclick = function (e) {
      e.stopPropagation();
      showSlide(currentSlideIndex - 1);
    };
  }

  if (heroSlideTimer) clearInterval(heroSlideTimer);
  heroSlideTimer = setInterval(() => {
    showSlide(currentSlideIndex + 1);
  }, 5000);
}

// ================= RENDER ALL HOMEPAGE SECTIONS & CONSISTENT PRODUCT CARDS =================
function renderHomepageSections() {
  const products = Store.getProducts();
  const wishlist = Store.getWishlist();
  const compareList = Store.getCompareList();

  renderHeroBanners();
  renderCelebrityPromoBanners();

  // 0A. "Deals of the Day" Product Carousel (Single source-of-truth product objects)
  const dodContainer = document.getElementById("deals-of-the-day-container");
  if (dodContainer) {
    const dodItems = products.slice(0, 6);
    dodContainer.innerHTML = dodItems.map(p => createProductCardHTML(p)).join("");
  }

  // B. "Suggested For You" Grid (Products 6..11 — 100% distinct from Deals of the Day)
  const suggested3ColContainer = document.getElementById("suggested-3col-container");
  if (suggested3ColContainer) {
    const suggestedProducts = products.slice(6, 12);
    suggested3ColContainer.innerHTML = suggestedProducts.map(p => createProductCardHTML(p)).join("");
  }

  // C. "More Products For You" Main Feed Grid (Products 12..30 — 100% distinct from above sections)
  renderHomeInfiniteFeed();

  attachCardEvents();
  renderReviewsAcrossAllPages();
}

let homeFeedLoadedCount = 36;

function createFlipkartHome2ColCardHTML(p) {
  const mrpPrice = p.originalPrice || Math.round(p.price * 2.8);
  const isSoldOut = Boolean(p.isSoldOut || p.stock === 0);

  // Soft peach badge (In Demand, Top Discount, Best Seller) matching Screenshot 3
  let badgeLabel = p.badge || "";
  if (!badgeLabel) {
    if (p.rating >= 4.6) badgeLabel = "In Demand";
    else if (p.discountPercentage >= 70 || p.price <= 699) badgeLabel = "Top Discount";
    else badgeLabel = "Best Seller";
  }
  let badgeClass = "in-demand";
  if (badgeLabel === "Top Discount") badgeClass = "top-discount";
  else if (badgeLabel === "Best Seller") badgeClass = "best-seller";

  const ratingVal = p.rating ? Number(p.rating).toFixed(1) : "4.3";
  const ratingCount = Number(p.ratingCount || 1240).toLocaleString("en-IN");

  // Bank offer line in Flipkart royal blue (strictly under 900)
  const bankDiscountPrice = Math.max(99, Math.round(p.price * 0.88));
  const bankOfferText = `${formatINR(bankDiscountPrice)} with Bank offer`;

  return `
    <div class="fk-home-2col-card product-card ${isSoldOut ? 'is-sold-out' : ''}" data-id="${p.id}" onclick="openProductDetailPage('${p.id}')">
      <div class="fk-home-card-img-wrap">
        ${badgeLabel ? `<span class="fk-home-soft-badge ${badgeClass}">${escapeHTML(badgeLabel)}</span>` : ''}
        <img src="${p.image}" alt="${escapeHTML(p.name || 'Flipkart Product')}" class="fk-home-card-img" loading="lazy" onerror="handleImageError(this, '${p.category || 'Electronics'}')">
        <div class="fk-home-img-rating">
          <span class="fk-home-star-num">${ratingVal} <i class="fas fa-star fk-green-star"></i></span>
          <span class="fk-home-rate-count">(${ratingCount})</span>
        </div>
        ${isSoldOut ? `<div class="fk-sold-out-overlay"><span>Sold Out</span></div>` : ''}
      </div>

      <div class="fk-home-card-info">
        <h3 class="fk-home-card-title" title="${escapeHTML(p.name || '')}">${escapeHTML(p.name || 'Flipkart Product')}</h3>

        <div class="fk-home-card-price-row">
          ${mrpPrice > p.price ? `<span class="fk-home-card-mrp">${formatINR(mrpPrice)}</span>` : ''}
          <span class="fk-home-card-price">${formatINR(p.price)}</span>
        </div>

        <div class="fk-home-card-bank-offer">${bankOfferText}</div>
      </div>
    </div>
  `;
}

function renderHomeInfiniteFeed() {
  const gridEl = document.getElementById("home-infinite-feed-grid");
  if (!gridEl) return;

  const products = Store.getProducts();
  homeFeedLoadedCount = 36;
  const visibleSlice = products.slice(12, 12 + homeFeedLoadedCount);
  gridEl.innerHTML = visibleSlice.map(p => createFlipkartHome2ColCardHTML(p)).join("");
  updateFloatingMoreButtonVisibility();
}

function loadMoreHomeInfiniteFeed() {
  const gridEl = document.getElementById("home-infinite-feed-grid");
  if (!gridEl) return;

  const products = Store.getProducts();
  const nextSlice = products.slice(12 + homeFeedLoadedCount, 12 + homeFeedLoadedCount + 24);
  if (nextSlice.length === 0) {
    showToast("You've viewed all top curated festival deals!");
    return;
  }

  homeFeedLoadedCount += nextSlice.length;
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = nextSlice.map(p => createFlipkartHome2ColCardHTML(p)).join("");
  while (tempDiv.firstChild) {
    gridEl.appendChild(tempDiv.firstChild);
  }

  // Smooth scroll down to reveal new products
  window.scrollBy({ top: 380, behavior: "smooth" });
  updateFloatingMoreButtonVisibility();
}

function updateFloatingMoreButtonVisibility() {
  const btn = document.getElementById("fk-floating-more-below");
  if (!btn) return;
  const homeView = document.getElementById("homepage-view");
  const isHomeVisible = homeView && homeView.style.display !== "none";
  const forYouFeed = document.getElementById("home-for-you-feed-container");
  const isForYouVisible = forYouFeed && forYouFeed.style.display !== "none";
  btn.style.display = (isHomeVisible && isForYouVisible) ? "inline-flex" : "none";
}

function triggerVisualSearch() {
  showToast("Visual Search Ready — Showing Top Camera & Smartphone Deals");
  const searchInput = document.getElementById("main-search-input");
  if (searchInput) {
    searchInput.value = "5G Camera Smartphones";
  }
  openCategoryPage("Mobiles");
}

function clearRecentlyViewed() {
  localStorage.removeItem("fk_recently_viewed");
  renderHomepageSections();
  showToast("Recently viewed history cleared.");
}

function createProductCardHTML(p) {
  const wishlist = Store.getWishlist();
  const isWishlisted = wishlist.includes(p.id);
  const mrpPrice = p.originalPrice || Math.round(p.price * 2.5);
  const discPct = p.discountPercentage || Math.min(99, Math.max(20, Math.round(((mrpPrice - p.price) / mrpPrice) * 100)));
  const isSoldOut = Boolean(p.isSoldOut || p.stock === 0);

  const badgeHTML = p.badge
    ? `<span class="fk-card-badge ${p.badge === 'In Demand' ? 'in-demand' : p.badge === 'Top Discount' ? 'top-discount' : 'new-launch'}">${escapeHTML(p.badge)}</span>`
    : '';

  const bankDiscountPrice = Math.max(99, Math.round(p.price * 0.88));
  const bankOfferHTML = `<div class="fk-card-bank-offer">${formatINR(bankDiscountPrice)} with Bank offer</div>`;

  return `
    <div class="product-card fk-clean-home-card ${isSoldOut ? 'is-sold-out' : ''}" data-id="${p.id}" onclick="openProductDetailPage('${p.id}')">
      <div class="product-image-wrap">
        <button type="button" class="wishlist-btn ${isWishlisted ? "active" : ""}" data-id="${p.id}" title="Add to Wishlist" onclick="event.stopPropagation(); toggleWishlist('${p.id}');">
          <i class="${isWishlisted ? "fas" : "far"} fa-heart"></i>
        </button>
        ${badgeHTML}
        <img src="${p.image}" alt="${escapeHTML(p.name || "Product")}" class="product-image" loading="lazy" onerror="handleImageError(this, '${p.category || "Electronics"}')">
        ${isSoldOut ? `<div class="fk-sold-out-overlay"><span>Sold Out</span></div>` : ''}
      </div>

      <div class="product-card-body">
        <h3 class="product-title fk-clean-card-title" title="${escapeHTML(p.name || "")}">${escapeHTML(p.name || "Flipkart Product")}</h3>

        <div class="product-rating fk-clean-card-rating">
          <span class="rating-pill">
            ${p.rating || "4.5"} <i class="fas fa-star"></i>
          </span>
          <span class="rating-count">(${Number(p.ratingCount || 120).toLocaleString("en-IN")})</span>
          ${
            p.isAssured
              ? `<span class="fk-blue-assured-shield" title="Flipkart Assured"><i class="fas fa-shield-alt"></i> Assured</span>`
              : ""
          }
        </div>

        <div class="product-price fk-clean-card-price">
          <span class="current-price">${formatINR(p.price)}</span>
          ${mrpPrice > p.price ? `<span class="original-price">${formatINR(mrpPrice)}</span>` : ""}
          <span class="discount">${discPct}% off</span>
        </div>

        ${bankOfferHTML}
      </div>
    </div>
  `;
}

function createFlipkartMobileListRowHTML(p) {
  const wishlist = Store.getWishlist();
  const isWishlisted = wishlist.includes(p.id);
  const mrpPrice = p.originalPrice || Math.round(p.price * 2.5);
  const discPct = p.discountPercentage || Math.min(99, Math.max(20, Math.round(((mrpPrice - p.price) / mrpPrice) * 100)));
  const isSoldOut = Boolean(p.isSoldOut || p.stock === 0);

  const ratingCountStr = p.ratingCountFormatted || (Number(p.ratingCount) > 1000 ? (p.ratingCount / 1000).toFixed(1) + "K+" : (p.ratingCount || 120));
  const wowPrice = Math.max(99, p.price - 30);
  const deliveryText = p.deliverySpeed || (p.isLive ? "Get in 13 Minutes" : "Get it by Tomorrow");
  const isMinutes = deliveryText.includes("Minutes");

  return `
    <div class="fk-list-product-row ${isSoldOut ? 'is-sold-out' : ''}" data-id="${p.id}">
      <div class="fk-list-left-col">
        ${p.isLive ? `<span class="fk-live-dot-pill"><span class="fk-live-red-dot"></span> LIVE</span>` : (p.isSponsored ? `<span class="fk-sponsored-tag-pill">AD</span>` : '')}
        <img src="${p.image}" alt="${p.name || 'Product'}" class="fk-list-product-img" loading="lazy" onerror="handleImageError(this, '${p.category || 'Electronics'}')">
        ${isSoldOut ? `<div class="fk-sold-out-overlay"><span>Sold Out</span></div>` : ''}
      </div>

      <div class="fk-list-right-col">
        <div class="fk-list-top-meta">
          ${p.isSponsored ? `<span class="fk-sponsored-subtext">Sponsored</span>` : `<span></span>`}
          <button type="button" class="wishlist-btn ${isWishlisted ? "active" : ""}" data-id="${p.id}" title="Add to Wishlist">
            <i class="${isWishlisted ? "fas" : "far"} fa-heart"></i>
          </button>
        </div>

        <h3 class="fk-list-product-title" title="${p.name || ''}">${p.name || 'Flipkart Product'}</h3>

        <div class="fk-list-rating-row">
          <span class="fk-list-rating-pill">${p.rating || '4.1'} <i class="fas fa-star"></i></span>
          <span class="fk-list-rating-count">${ratingCountStr}</span>
          <span class="fk-list-trust-shield"><i class="fas fa-shield-alt"></i> Trust Shield</span>
        </div>

        <div class="fk-list-price-row">
          <span class="fk-list-discount-arrow"><i class="fas fa-arrow-down"></i>${discPct}%</span>
          <span class="fk-list-original-mrp">${formatINR(mrpPrice)}</span>
          <span class="fk-list-current-price">${formatINR(p.price)}</span>
        </div>

        <div class="fk-list-wow-row">
          <span class="fk-wow-bold">wow!</span> <span class="fk-wow-val">${formatINR(wowPrice)}</span>
          <span class="fk-wow-sub">with Exchange offer + more</span>
        </div>

        <div class="fk-list-badge-row">
          <span class="fk-sale-discount-pill">${p.badge || 'Top Discount of the Sale'}</span>
        </div>

        <div class="fk-list-delivery-row">
          ${isMinutes ? `<span>Get in</span> <strong class="fk-minutes-pink">${deliveryText.replace('Get in', '').trim()}</strong>` : `<span>${deliveryText}</span>`}
        </div>

        <div class="fk-list-warranty-row">
          ${p.warranty || `1 year warranty by ${p.brand || 'Flipkart Assured'}`}
        </div>
      </div>
    </div>
  `;
}

function attachCardEvents() {
  document.querySelectorAll(".product-card, .fk-list-product-row, .fk-home-2col-card, .fk-arched-card, .fk-clean-home-card").forEach(card => {
    card.style.cursor = "pointer";
    card.onclick = function (e) {
      if (e.target.closest("button") || e.target.closest("label") || e.target.closest("input") || e.target.closest(".wishlist-btn") || e.target.closest("a")) return;
      let id = this.getAttribute("data-id");
      if (!id) {
        const inlineOnclick = this.getAttribute("onclick") || "";
        const m = inlineOnclick.match(/openProductDetailPage\(['"]([^'"]+)['"]\)/);
        if (m) id = m[1];
      }
      if (id) {
        openProductDetailPage(id);
      }
    };
  });

  document.querySelectorAll(".card-btn.add-cart").forEach(btn => {
    btn.onclick = function (e) {
      e.stopPropagation();
      const id = this.getAttribute("data-id");
      addToCart(id, 1);
    };
  });

  document.querySelectorAll(".card-btn.buy-now").forEach(btn => {
    btn.onclick = function (e) {
      e.stopPropagation();
      const id = this.getAttribute("data-id");
      addToCart(id, 1);
      openCartPage();
    };
  });

  document.querySelectorAll(".product-card .wishlist-btn, .fk-list-product-row .wishlist-btn").forEach(btn => {
    btn.onclick = function (e) {
      e.stopPropagation();
      const id = this.getAttribute("data-id");
      toggleWishlist(id, this);
    };
  });

  document.querySelectorAll(".compare-card-cb").forEach(cb => {
    cb.onchange = function (e) {
      e.stopPropagation();
      const id = this.getAttribute("data-id");
      toggleCompareProduct(id);
    };
  });
}

// Global delegated product click listener ensures 100% responsiveness on all devices
document.addEventListener("click", function (e) {
  if (e.target.closest("button") || e.target.closest("input") || e.target.closest("label") || e.target.closest(".wishlist-btn") || e.target.closest("a")) return;
  const card = e.target.closest(".product-card, .fk-home-2col-card, .fk-arched-card, .fk-clean-home-card, .fk-list-product-row");
  if (!card) return;
  let id = card.getAttribute("data-id");
  if (!id) {
    const inlineOnclick = card.getAttribute("onclick") || "";
    const m = inlineOnclick.match(/openProductDetailPage\(['"]([^'"]+)['"]\)/);
    if (m) id = m[1];
  }
  if (id) {
    openProductDetailPage(id);
  }
});

// ================= PRODUCT COMPARISON SYSTEM =================
let userCheckedCompareInSession = false;

function toggleCompareProduct(productId) {
  userCheckedCompareInSession = true;
  let list = Store.getCompareList();
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
    showToast("Removed from comparison list.");
  } else {
    if (list.length >= 4) {
      showToast("You can compare up to 4 products at a time.");
      renderHomepageSections();
      return;
    }
    list.push(productId);
    showToast("Added to Product Compare!");
  }
  Store.saveCompareList(list);
}

function clearCompareList() {
  userCheckedCompareInSession = false;
  Store.saveCompareList([]);
  if (document.getElementById("compare-page-view").style.display === "block") {
    renderComparePage();
  }
  renderHomepageSections();
}

function renderCompareTray() {
  const tray = document.getElementById("compare-floating-tray");
  const itemsWrap = document.getElementById("compare-tray-items");
  const countEl = document.getElementById("compare-tray-count");
  if (!tray || !itemsWrap) return;

  const list = Store.getCompareList();
  // Synchronize all compare checkboxes across the page
  document.querySelectorAll(".compare-card-cb").forEach(cb => {
    const id = cb.getAttribute("data-id");
    cb.checked = list.includes(id);
  });

  if (!userCheckedCompareInSession || list.length === 0) {
    tray.style.setProperty("display", "none", "important");
    return;
  }

  if (countEl) {
    countEl.textContent = String(list.length);
  }

  const products = Store.getProducts();
  const selected = list.map(id => products.find(p => p.id === id)).filter(Boolean);
  tray.style.setProperty("display", "flex", "important");
  itemsWrap.innerHTML = selected
    .map(
      p => `<img src="${p.image}" alt="${p.name}" title="${p.name}" class="compare-tray-thumb" onerror="handleImageError(this, '${p.category}')">`
    )
    .join("");
}

function openComparePage() {
  renderComparePage();
  showPage("compare-page-view");
}

function renderComparePage() {
  const container = document.getElementById("compare-table-container");
  if (!container) return;
  const list = Store.getCompareList();
  const products = Store.getProducts();
  const items = list.map(id => products.find(p => p.id === id)).filter(Boolean);

  if (items.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 48px 20px;">
        <i class="fas fa-balance-scale" style="font-size: 42px; color: #cbd5e1; margin-bottom: 12px;"></i>
        <h3>No Products Selected for Comparison</h3>
        <p style="font-size: 13px; color: #878787; margin-top: 6px;">Check the "Compare" box on any product card to compare specifications and prices side-by-side.</p>
        <button onclick="openCategoryPage('all')" style="margin-top: 16px; background: #2874f0; color: white; border: none; padding: 10px 20px; font-weight: 700; border-radius: 2px;">Browse Products</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <table class="compare-table">
      <tbody>
        <tr>
          <th>Product</th>
          ${items
            .map(
              p => `
            <td>
              <div style="text-align: center;">
                <img src="${p.image}" alt="${p.name}" style="height: 120px; object-fit: contain; margin-bottom: 8px;" onerror="handleImageError(this, '${p.category}')">
                <div style="font-weight: 700; color: #2874f0; cursor: pointer;" onclick="openProductDetailPage('${p.id}')">${p.name}</div>
              </div>
            </td>
          `
            )
            .join("")}
        </tr>
        <tr>
          <th>Big Billion 90% Price</th>
          ${items.map(p => `<td style="font-size: 18px; font-weight: 800; color: #212121;">${formatINR(p.price)}</td>`).join("")}
        </tr>
        <tr>
          <th>Reference Selling Price</th>
          ${items.map(p => `<td style="color: #64748b; text-decoration: line-through;">${formatINR(p.referenceSellingPrice || p.originalPrice)}</td>`).join("")}
        </tr>
        <tr>
          <th>Original MRP</th>
          ${items.map(p => `<td style="color: #94a3b8; text-decoration: line-through;">${formatINR(p.originalPrice)}</td>`).join("")}
        </tr>
        <tr>
          <th>Customer Rating</th>
          ${items.map(p => `<td><span class="rating-pill">${p.rating} ★</span> (${(p.ratingCount || 100).toLocaleString("en-IN")})</td>`).join("")}
        </tr>
        <tr>
          <th>Brand & Category</th>
          ${items.map(p => `<td><strong>${p.brand || "Flipkart"}</strong> · ${p.category}</td>`).join("")}
        </tr>
        <tr>
          <th>Availability</th>
          ${items.map(p => `<td style="color: #388e3c; font-weight: 700;">In Stock (${p.stock || 40} units)</td>`).join("")}
        </tr>
        <tr>
          <th>Key Highlights</th>
          ${items.map(p => `<td style="font-size: 12px; color: #475569;">${p.description || "-"}</td>`).join("")}
        </tr>
        <tr>
          <th>Action</th>
          ${items
            .map(
              p => `
            <td>
              <button onclick="addToCart('${p.id}', 1)" class="pdp-btn cart" style="width: 100%; padding: 8px; font-size: 12px; margin-bottom: 6px;">Add to Cart</button>
              <button onclick="toggleCompareProduct('${p.id}'); renderComparePage();" style="width: 100%; background: none; border: 1px solid #cbd5e1; padding: 6px; font-size: 11px;">Remove</button>
            </td>
          `
            )
            .join("")}
        </tr>
      </tbody>
    </table>
  `;
}

// ================= SHOPPING CART FUNCTIONS =================
function addToCart(productId, qty = 1) {
  const products = Store.getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const cart = Store.getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      referenceSellingPrice: product.referenceSellingPrice || product.originalPrice,
      originalPrice: product.originalPrice,
      discountPercentage: product.discountPercentage,
      image: product.image,
      category: product.category,
      quantity: qty
    });
  }

  Store.saveCart(cart);
  showToast(`Added ${product.name.slice(0, 26)}... (${formatINR(product.price)}) to Cart!`);
}

function updateCartQuantity(productId, delta) {
  const cart = Store.getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    Store.saveCart(cart);
    renderCartPage();
  }
}

function removeFromCart(productId) {
  let cart = Store.getCart();
  cart = cart.filter(i => i.id !== productId);
  Store.saveCart(cart);
  renderCartPage();
  showToast("Item removed from Cart");
}

function toggleWishlist(productId, btnElement) {
  let wishlist = Store.getWishlist();
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
    if (btnElement) {
      btnElement.classList.remove("active");
      const icon = btnElement.querySelector("i");
      if (icon) icon.className = "far fa-heart";
    }
    showToast("Removed from Wishlist");
  } else {
    wishlist.push(productId);
    if (btnElement) {
      btnElement.classList.add("active");
      const icon = btnElement.querySelector("i");
      if (icon) icon.className = "fas fa-heart";
    }
    showToast("Saved to your Wishlist!");
  }
  Store.saveWishlist(wishlist);
}

// ================= ROUTING & VIEW CONTROLLER (Separate Home Tab State vs Full Categories Page State) =================
let activeHomeCategoryTab = "all";
let activeHomeSubcategoryFilter = "all";

const HOME_CATEGORY_BANNERS_META = {
  Fashion: {
    title: "Celebrate Diwali in Style Now — Buy Now, Pay Later with ZestMoney",
    image: "/assets/aistudio/banner_big_diwali_zest.jpg"
  },
  Mobiles: {
    title: "Sale Starts 9th Oct — Yahan Kuch Bhi Ho Sakta Hai — India's Smartphone Destination",
    image: "/assets/aistudio/035760d7406c6b45.jpg"
  },
  Electronics: {
    title: "Early Bird Deals Live Now — Grab Mega Discounts on Tech",
    image: "/assets/aistudio/8cebee04fa48d48b_9425dd8c.jpg"
  },
  Appliances: {
    title: "The Big Billion Days — Ab India Hoga Budget Se Mukt",
    image: "/assets/aistudio/banner_bbd_amitabh_budget.jpg"
  },
  Beauty: {
    title: "Early Bird Deals Live Now — Powered by PUMA & mamaearth",
    image: "/assets/aistudio/71e218c3b8dddb59.jpg"
  },
  Home: {
    title: "Big Billion Sale — Sale Is Live — Shop Your Essentials Now!",
    image: "/assets/aistudio/banner_bbd_sale_is_live_calendar.jpg"
  },
  Grocery: {
    title: "Big Billion Sale — Sale Is Live — Shop Your Essentials Now!",
    image: "/assets/aistudio/banner_bbd_sale_is_live_calendar.jpg"
  },
  Toys: {
    title: "The Big Billion Days — Tip Sheet!",
    image: "/assets/aistudio/banner_bbd_tip_sheet.jpg"
  },
  Sports: {
    title: "The Big Billion Days Starts on 9th Oct — Early Access on 8th Oct",
    image: "/assets/aistudio/banner_bbd_starts_9th_oct.jpg"
  },
  Books: {
    title: "The Big Billion Days — Tip Sheet!",
    image: "/assets/aistudio/banner_bbd_tip_sheet.jpg"
  },
  Travel: {
    title: "Celebrate Diwali in Style Now — Big Diwali Sale",
    image: "/assets/aistudio/banner_big_diwali_zest.jpg"
  }
};

function syncHeaderCategoryTabHighlight(catName) {
  const normalized = (catName || "all").toLowerCase();
  document.querySelectorAll("#fk-icon-cat-strip .fk-icon-cat-item").forEach(a => {
    const itemCat = (a.getAttribute("data-cat") || "").toLowerCase();
    const isForYou = (normalized === "all" || normalized === "foryou") && (itemCat === "all" || itemCat === "foryou");
    a.classList.toggle("active", isForYou || itemCat === normalized);
  });
}

function renderHomeCategoryFeed(catName, subcatFilter = "all") {
  const container = document.getElementById("home-category-feed-container");
  if (!container) return;

  const products = Store.getProducts();
  const wishlist = Store.getWishlist();
  const catProducts = products.filter(p => (p.category || "").toLowerCase() === catName.toLowerCase());
  const subcategories = Array.from(new Set(catProducts.map(p => p.subcategory).filter(Boolean)));

  const filteredProducts =
    subcatFilter && subcatFilter !== "all"
      ? catProducts.filter(p => (p.subcategory || "").toLowerCase() === subcatFilter.toLowerCase())
      : catProducts;

  const meta = HOME_CATEGORY_BANNERS_META[catName] || {
    title: `${catName} Festive Blockbuster Store`,
    image: "/assets/aistudio/8cebee04fa48d48b_9425dd8c.jpg"
  };

  container.innerHTML = `
    <!-- Category-Specific 943x460 Full-Bleed Promotional Hero Banner -->
    <section class="fk-home-cat-banner-wrap" style="margin-bottom: 14px;">
      <div style="border-radius: 14px; overflow: hidden; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.14); position: relative;">
        <img
          src="${meta.image}"
          alt="${escapeHTML(meta.title)}"
          class="fk-full-banner-poster-img"
          onclick="document.getElementById('home-cat-products-grid-anchor').scrollIntoView({ behavior: 'smooth' })"
        />
        <button
          type="button"
          onclick="filterHomeFeedByCategory('all')"
          style="position: absolute; top: 10px; right: 10px; background: rgba(15, 23, 42, 0.82); color: #ffffff; border: 1px solid rgba(255,255,255,0.35); padding: 6px 12px; border-radius: 999px; font-size: 11px; font-weight: 800; cursor: pointer; backdrop-filter: blur(4px);"
        >
          ← Back to For You
        </button>
      </div>
    </section>

    <!-- Subcategory Filter Pills on Home Feed -->
    <section class="fk-home-subcat-pills-bar" style="display: flex; align-items: center; gap: 8px; overflow-x: auto; padding: 4px 2px 12px; margin-bottom: 12px; scrollbar-width: none;">
      <button
        type="button"
        onclick="filterHomeFeedByCategory('${catName}', 'all')"
        style="flex-shrink: 0; padding: 7px 14px; border-radius: 999px; font-size: 12px; font-weight: 800; cursor: pointer; border: 1.5px solid ${subcatFilter === "all" ? "#2874f0" : "#e2e8f0"}; background: ${subcatFilter === "all" ? "#2874f0" : "#f8fafc"}; color: ${subcatFilter === "all" ? "#ffffff" : "#1e293b"};"
      >
        All ${catName} (${catProducts.length})
      </button>
      ${subcategories
        .map(sub => {
          const isActive = subcatFilter.toLowerCase() === sub.toLowerCase();
          return `
          <button
            type="button"
            onclick="filterHomeFeedByCategory('${catName}', '${sub.replace(/'/g, "\\'")}')"
            style="flex-shrink: 0; padding: 7px 14px; border-radius: 999px; font-size: 12px; font-weight: 700; cursor: pointer; border: 1.5px solid ${isActive ? "#2874f0" : "#e2e8f0"}; background: ${isActive ? "#eff6ff" : "#ffffff"}; color: ${isActive ? "#1d4ed8" : "#475569"};"
          >
            ${sub}
          </button>
        `;
        })
        .join("")}
    </section>

    <!-- Quick Filter Pills on Category Feed (Screenshot 20261106-122501) -->
    <div class="fk-quick-filter-strip" style="margin-bottom: 10px;">
      <button type="button" class="fk-filter-pill-btn active" onclick="applyQuickSort('default')">
        <i class="fas fa-sliders-h"></i> Sort &amp; Filter
      </button>
      <button type="button" class="fk-filter-pill-btn" onclick="applyQuickSort('discount')">
        🎆 Top Sale Discounts
      </button>
      <button type="button" class="fk-filter-pill-btn" onclick="applyQuickSort('minutes')">
        <i class="fas fa-motorcycle"></i> Get in <span class="fk-minutes-pink">Minutes</span>
      </button>
      <button type="button" class="fk-filter-pill-btn" onclick="applyQuickSort('trust')">
        <i class="fas fa-shield-alt"></i> Trust Shield
      </button>
      <button type="button" class="fk-filter-pill-btn" onclick="applyQuickSort('price-asc')">
        Price: Low to High
      </button>
      <button type="button" class="fk-filter-pill-btn" onclick="applyQuickSort('rating')">
        ⭐ 4★ &amp; above
      </button>
      <button type="button" class="fk-filter-pill-btn" onclick="toggleListingViewMode()">
        <i class="${currentListingViewMode === 'list' ? 'fas fa-th-large' : 'fas fa-bars'}"></i> ${currentListingViewMode === 'list' ? 'Grid View' : 'List View'}
      </button>
    </div>

    <!-- Sponsored Festive Hero Banner Card for Mobiles & Gadgets (Screenshot 20261106-122501) -->
    ${catName === "Mobiles" ? `
      <div class="fk-sponsored-festive-card" onclick="openProductDetailPage('prod-ai-nova-2-power')">
        <div class="fk-ad-label-pill left">AD</div>
        <div class="fk-ad-label-pill right">AD</div>
        <div class="fk-sf-content">
          <div class="fk-sf-left">
            <div class="fk-sf-badge-row">
              <span class="fk-sf-spec">48MP Sony IMX582 Camera</span>
              <span class="fk-sf-spec">7000mAh Battery</span>
            </div>
            <h3 class="fk-sf-title">Ai<sup>+</sup> Nova 2 Power <sup>5G</sup></h3>
            <p class="fk-sf-sub">The Perfect Festive Gift</p>
            <span class="fk-sf-offers-tag">*Incl. All Offers</span>
          </div>
          <div class="fk-sf-right">
            <img src="${getAccurateProductStudioImage({ id: 'prod-ai-nova-2-power', name: 'Ai+ Nova 2 Power 5G (Electric Blue, 128 GB)', brand: 'Ai+', category: 'Mobiles' }, 0)}" alt="Ai+ Nova 2 Power 5G" class="fk-sf-gift-img">
          </div>
        </div>
        <div class="fk-sf-bottom-bar">
          <span class="fk-sf-price-text">From ₹749* | Buy Now</span>
          <button class="fk-sf-circle-arrow"><i class="fas fa-arrow-right"></i></button>
        </div>
      </div>
    ` : ''}

    <!-- Category Product List Directly on the Home Feed -->
    <section class="product-section" id="home-cat-products-grid-anchor" style="padding: 8px 12px 24px;">
      <div class="section-header" style="margin-bottom: 12px;">
        <div class="section-title-wrap">
          <h2 class="section-title">${subcatFilter !== "all" ? `${catName} › ${subcatFilter}` : `${catName} Top Offers & Bestsellers`}</h2>
          <span style="font-size: 12px; color: #16a34a; font-weight: 700;">Showing ${Math.min(36, filteredProducts.length)} of ${filteredProducts.length} items (All Slashed Under ₹900)</span>
        </div>
      </div>

      ${currentListingViewMode === "list" ? `
        <div class="fk-mobile-products-list-wrap">
          ${filteredProducts.slice(0, 36).map(p => createFlipkartMobileListRowHTML(p)).join("")}
        </div>
      ` : `
        <div class="plp-grid">
          ${filteredProducts.slice(0, 36).map(p => createProductCardHTML(p)).join("")}
        </div>
      `}

      ${filteredProducts.length > 36 ? `
        <div class="fk-load-more-wrap">
          <button type="button" class="fk-load-more-btn" onclick="openCategoryPage('${catName}')">
            View All ${filteredProducts.length} ${catName} Products <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      ` : ''}
    </section>
  `;

  attachCardEvents();
}

let pageSkeletonTimer = null;
let lastActivePageId = "home";

function triggerPageSkeletonLoader(durationMs = 240) {
  const skel = document.getElementById("fk-page-skeleton-loader");
  if (!skel) return;
  if (pageSkeletonTimer) clearTimeout(pageSkeletonTimer);
  skel.style.display = "block";
  pageSkeletonTimer = setTimeout(() => {
    skel.style.display = "none";
  }, durationMs);
}

function filterHomeFeedByCategory(catName, subcatFilter = "all") {
  activeHomeCategoryTab = catName || "all";
  activeHomeSubcategoryFilter = subcatFilter || "all";

  triggerPageSkeletonLoader(210);

  // Hide Cart sticky bottom bar when on Home
  const stickyBottomBar = document.getElementById("cart-sticky-bottom-bar");
  if (stickyBottomBar) stickyBottomBar.style.display = "none";

  // Ensure we stay on #homepage-view with top red header visible and bottom nav on "Home"
  document.querySelectorAll(".page-view").forEach(p => (p.style.display = "none"));
  const homeView = document.getElementById("homepage-view");
  if (homeView) homeView.style.display = "block";
  lastActivePageId = "home";
  syncBottomNavHighlight("home");
  syncHeaderCategoryTabHighlight(activeHomeCategoryTab);

  const forYouContainer = document.getElementById("home-for-you-feed-container");
  const catFeedContainer = document.getElementById("home-category-feed-container");

  if (activeHomeCategoryTab === "all" || activeHomeCategoryTab.toLowerCase() === "foryou") {
    if (catFeedContainer) catFeedContainer.style.display = "none";
    if (forYouContainer) forYouContainer.style.display = "block";
    renderHomepageSections();
  } else {
    if (forYouContainer) forYouContainer.style.display = "none";
    if (catFeedContainer) {
      catFeedContainer.style.display = "block";
      renderHomeCategoryFeed(activeHomeCategoryTab, activeHomeSubcategoryFilter);
    }
  }

  updateFloatingMoreButtonVisibility();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPage(pageId) {
  if (pageId === "admin-dashboard-view" && !adminSessionToken) {
    openDiscreetAdminAuth();
    return;
  }

  if (lastActivePageId !== pageId) {
    triggerPageSkeletonLoader(240);
    lastActivePageId = pageId;
  }

  document.querySelectorAll(".page-view").forEach(p => (p.style.display = "none"));

  // Ensure Cart sticky bottom bar is only shown when on cart-page-view with items
  const stickyBottomBar = document.getElementById("cart-sticky-bottom-bar");
  if (stickyBottomBar && pageId !== "cart-page-view") {
    stickyBottomBar.style.display = "none";
  }

  // Ensure Address sticky bottom bar is only shown when on address-page-view
  const addrStickyBar = document.getElementById("address-sticky-bottom-bar");
  if (addrStickyBar) {
    addrStickyBar.style.display = pageId === "address-page-view" ? "flex" : "none";
  }

  if (pageId === "home") {
    document.getElementById("homepage-view").style.display = "block";
    const forYouContainer = document.getElementById("home-for-you-feed-container");
    const catFeedContainer = document.getElementById("home-category-feed-container");
    if (activeHomeCategoryTab === "all" || activeHomeCategoryTab.toLowerCase() === "foryou") {
      if (catFeedContainer) catFeedContainer.style.display = "none";
      if (forYouContainer) forYouContainer.style.display = "block";
      renderHomepageSections();
    } else {
      if (forYouContainer) forYouContainer.style.display = "none";
      if (catFeedContainer) {
        catFeedContainer.style.display = "block";
        renderHomeCategoryFeed(activeHomeCategoryTab, activeHomeSubcategoryFilter);
      }
    }
    syncBottomNavHighlight("home");
  } else {
    document.getElementById("homepage-view").style.display = "none";
    const target = document.getElementById(pageId);
    if (target) target.style.display = "block";
    if (
      pageId === "cart-page-view" ||
      pageId === "address-page-view" ||
      pageId === "add-address-form-view" ||
      pageId === "checkout-page-view"
    ) {
      syncBottomNavHighlight("cart");
    } else if (
      pageId === "account-page-view" ||
      pageId === "orders-page-view" ||
      pageId === "wishlist-page-view" ||
      pageId === "login-page-view"
    ) {
      syncBottomNavHighlight("account");
    } else if (pageId === "plp-page-view") {
      syncBottomNavHighlight("categories");
    }
    renderReviewsAcrossAllPages();
  }

  updateFloatingMoreButtonVisibility();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectServiceTile(serviceKey, btnEl) {
  document.querySelectorAll(".fk-service-tile").forEach(b => b.classList.remove("active"));
  const targetTile = btnEl || document.getElementById(`tile-${serviceKey}`);
  if (targetTile) targetTile.classList.add("active");

  if (serviceKey === "flipkart") {
    filterHomeFeedByCategory("all");
  } else if (serviceKey === "minutes") {
    openMinutesExpressModal();
  } else if (serviceKey === "travel") {
    openTravelDeskModal();
  } else if (serviceKey === "value365") {
    filterHomeFeedByCategory("all");
    showToast("Value 365: Extra 55% Price Slash & 96% Storewide Festival Reduction!");
  }
}

function selectHeaderCatTab(linkEl, catName) {
  // Top Navigation Tabs ONLY filter the home feed content below the red header
  filterHomeFeedByCategory(catName || "all");
}

function handleQRScannerClick() {
  showToast("Flipkart Scan & Pay / Product Barcode Scanner Ready — Showing Top Mobile Deals");
  filterHomeFeedByCategory("Mobiles");
}

function syncBottomNavHighlight(tabKey) {
  document.querySelectorAll("#fk-bottom-pill-nav .fk-bnav-item").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-bnav") === tabKey);
  });
}

function switchBottomNav(tabKey) {
  syncBottomNavHighlight(tabKey);
  if (tabKey === "home") {
    filterHomeFeedByCategory("all");
  } else if (tabKey === "play") {
    openPlayReelsModal();
  } else if (tabKey === "categories") {
    // ONLY the bottom navigation "Categories" button opens the full "Categories & Filters" page
    openFullCategoriesDirectoryPage("all");
  } else if (tabKey === "account") {
    openAccountPage("profile");
  } else if (tabKey === "cart") {
    openCartPage();
  }
}

// ================= PRODUCT DETAIL PAGE (PDP) =================
let currentPDPProductId = null;

function openProductDetailPage(productId) {
  try {
    const products = Store.getProducts();
    let product = null;
    if (productId) {
      const cleanId = String(productId).trim();
      product = products.find(p => p.id === cleanId) ||
                products.find(p => p.id && p.id.toLowerCase() === cleanId.toLowerCase()) ||
                products.find(p => p.id && (p.id.toLowerCase().includes(cleanId.toLowerCase()) || cleanId.toLowerCase().includes(p.id.toLowerCase())));
    }
    if (!product && products.length > 0) {
      product = products[0];
    }
    if (!product) {
      console.warn("Product not found for ID:", productId);
      return;
    }

    currentPDPProductId = product.id;
    Store.addRecentlyViewed(product.id);

    const pdpContainer = document.getElementById("pdp-container-dynamic");
    if (!pdpContainer) return;

  const wishlist = Store.getWishlist();
  const isWishlisted = wishlist.includes(product.id);
  const refPrice = product.referenceSellingPrice || product.originalPrice || product.price;

  const specsRows = product.specs
    ? Object.entries(product.specs)
        .map(
          ([k, v]) =>
            `<tr><td style="color: #878787; width: 160px; font-weight: 500; font-size: 13px;">${k}</td><td style="color: #212121; font-size: 13px;">${v}</td></tr>`
        )
        .join("")
    : '<tr><td style="color: #878787; width: 160px;">General</td><td>100% Genuine Product</td></tr>';

  const defaultHighlightsList =
    Array.isArray(product.highlightsList) && product.highlightsList.length > 0
      ? product.highlightsList
      : product.category === "Mobiles" || /iphone|galaxy|phone/i.test(product.name)
      ? [
          "6.1 inch Super Retina XDR display",
          "A16 Bionic chip",
          "48MP Main Camera",
          product.description || "128 GB ROM | 5G Dual SIM Support"
        ]
      : product.specs
      ? Object.entries(product.specs)
          .slice(0, 4)
          .map(([k, v]) => `${k}: ${v}`)
      : [
          "6.1 inch Super Retina XDR display",
          "A16 Bionic chip",
          "48MP Main Camera"
        ];

  const highlights = defaultHighlightsList
    .map(
      item =>
        `<li class="fk-pdp-highlight-bullet">${item}</li>`
    )
    .join("");

  const variants = product.variants || ["Standard Edition"];
  const variantsHTML = variants
    .map(
      (v, i) =>
        `<button class="variant-pill ${i === 0 ? "active" : ""}" onclick="selectPDPVariant(this, '${v}')">${v}</button>`
    )
    .join("");

  // Related products
  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 6);
  const reviews = Store.getReviews(product.id);
  const qaList = Store.getQA(product.id);

  const galleryImages = [
    product.image || getAccurateProductStudioImage(product, 0),
    getAccurateProductStudioImage(product, 1),
    getAccurateProductStudioImage(product, 2)
  ];
  window.__currentPDPGalleryImages = galleryImages;

  const displayRating = Number(product.rating || 4.8).toFixed(1);

  pdpContainer.innerHTML = `
    <!-- Clean Flipkart Breadcrumb Bar -->
    <div class="fk-pdp-breadcrumb-bar">
      <a href="#" onclick="showPage('home'); return false;">Home</a>
      <span>›</span>
      <a href="#" onclick="openCategoryPage('${product.category}'); return false;">${product.category}</a>
      <span>›</span>
      <span class="fk-pdp-breadcrumb-current">${product.name}</span>
    </div>

    <div class="pdp-container fk-pdp-clean-layout">
      <!-- Top/Left: Clean Single-Image Gallery with Small Thumbnail Dots Below -->
      <div class="pdp-gallery fk-pdp-gallery-clean">
        <div class="fk-pdp-clean-image-box">
          <!-- Top-Right Clean Circle Wishlist & Share Buttons -->
          <div class="fk-pdp-top-right-actions">
            <button type="button" class="wishlist-btn ${isWishlisted ? "active" : ""} fk-pdp-circle-icon-btn" id="pdp-wish-btn" data-id="${product.id}" title="Add to Wishlist">
              <i class="fa${isWishlisted ? "s" : "r"} fa-heart" style="color: ${isWishlisted ? "#e11d48" : "#64748b"}; font-size: 16px;"></i>
            </button>
            <button type="button" class="fk-pdp-circle-icon-btn" onclick="shareCurrentPDPProduct('${product.id}')" title="Share Product">
              <i class="fas fa-share-alt" style="color: #475569; font-size: 15px;"></i>
            </button>
          </div>

          <div class="fk-pdp-main-img-holder">
            <img src="${galleryImages[0]}" alt="${product.name}" id="pdp-main-img" class="fk-pdp-clean-main-img" onerror="handleImageError(this, '${product.category}')">
          </div>
        </div>

        <!-- Small Thumbnail Dots Below Main Product Image -->
        <div class="fk-pdp-carousel-dots" id="pdp-carousel-dots">
          ${galleryImages
            .map(
              (_imgUrl, idx) =>
                `<button type="button" class="fk-pdp-carousel-dot ${idx === 0 ? "active" : ""}" onclick="switchPDPMainImageByIndex(${idx})" aria-label="Image ${idx + 1}"></button>`
            )
            .join("")}
        </div>
      </div>

      <!-- Product Details, Green Rating Box, Pricing, Available Offers & Highlights -->
      <div class="pdp-info fk-pdp-info-clean">
        <div class="fk-pdp-brand-label">${product.brand || product.category}</div>
        <h1 class="pdp-title fk-pdp-clean-title">${product.name}</h1>

        <!-- Real Flipkart App Green Rating Box (4.8 ★) + Assured Badge -->
        <div class="pdp-rating-row fk-pdp-rating-strip">
          <span class="fk-pdp-green-rating-box">${displayRating} ★</span>
          <span class="rating-count">${(product.ratingCount || 42850).toLocaleString("en-IN")} Ratings &amp; ${reviews.length} Reviews</span>
          <span class="fk-blue-assured-shield fk-pdp-assured-lg">
            <i class="fas fa-shield-alt"></i> Assured
          </span>
        </div>

        <div class="pdp-price-box fk-pdp-clean-price-box">
          <span class="fk-pdp-extra-off-tag">Extra ${formatINR(Math.max(100, refPrice - product.price))} off</span>
          <div class="pdp-price-row" style="margin-top: 4px; display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap;">
            <span class="pdp-current-price" style="font-size: 26px; font-weight: 800; color: #111827;">${formatINR(product.price)}</span>
            <span class="pdp-original-price" style="font-size: 15px; color: #878787; text-decoration: line-through;">${formatINR(refPrice)}</span>
            <span class="pdp-discount" style="font-size: 15px; font-weight: 700; color: #388e3c;">${product.discountPercentage || 25}% off</span>
          </div>
          <p style="font-size: 12px; color: #64748b; margin-top: 4px;">Free Delivery by Tomorrow</p>
        </div>

        <!-- Variant Selector -->
        <div style="margin-bottom: 16px;">
          <span style="font-size: 12px; font-weight: 700; color: #878787; display: block; margin-bottom: 6px;">SELECT VARIANT: <strong id="pdp-selected-variant" style="color: #212121;">${variants[0]}</strong></span>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${variantsHTML}
          </div>
        </div>

        <!-- Clean Available Offers Section -->
        <div class="pdp-offers fk-pdp-clean-offers">
          <h4 class="pdp-offers-title">Available Offers</h4>
          <div class="pdp-offer-item">
            <i class="fas fa-tag"></i>
            <span><strong>Bank Offer</strong> Flat ₹5,000 instant discount on SBI Credit Cards.</span>
          </div>
          <div class="pdp-offer-item">
            <i class="fas fa-tag"></i>
            <span><strong>Bank Offer</strong> 5% Unlimited Cashback on Flipkart Axis Bank Credit Card.</span>
          </div>
          <div class="pdp-offer-item">
            <i class="fas fa-tag"></i>
            <span><strong>Special Price</strong> Get extra ${product.discountPercentage || 25}% off (price inclusive of cashback/coupon).</span>
          </div>
        </div>

        <!-- Clean Highlights Section Right Below Available Offers -->
        <div class="fk-pdp-highlights-card">
          <h4 class="fk-pdp-section-heading">Highlights</h4>
          <ul class="fk-pdp-highlights-list">
            ${highlights}
          </ul>
        </div>

        <!-- Delivery Pincode Checker -->
        <div class="pdp-pincode-check">
          <span style="font-size: 13px; font-weight: 700; color: #878787;"><i class="fas fa-map-marker-alt" style="margin-right: 4px; color: #2874f0;"></i> Delivery</span>
          <input type="text" placeholder="Enter 6-digit Pincode" value="560034" class="pdp-pincode-input" id="pincode-input" maxlength="6">
          <button class="pdp-pincode-btn" onclick="checkPincode()">Check</button>
          <span id="pincode-status" style="font-size: 12px; color: #388e3c; font-weight: 600;">Delivery by Tomorrow, 11 PM | Free</span>
        </div>

        <!-- Specifications Table -->
        <div style="margin-bottom: 24px;">
          <h4 style="font-size: 15px; font-weight: 700; margin-bottom: 10px; border-bottom: 1px solid #f0f0f0; padding-bottom: 8px;">Specifications</h4>
          <table class="pdp-specs-table">
            <tbody>
              ${specsRows}
            </tbody>
          </table>
        </div>

        <!-- Customer Reviews Section -->
        <div style="border-top: 1px solid #f0f0f0; padding-top: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h4 style="font-size: 16px; font-weight: 800; color: #212121;">Ratings &amp; Reviews</h4>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="fk-pdp-green-rating-box">${displayRating} ★</span>
              <span style="font-size: 12px; color: #64748b; font-weight: 600;">${(product.ratingCount || 42850).toLocaleString("en-IN")} ratings</span>
            </div>
          </div>

          <div>
            ${reviews
              .slice(0, 3)
              .map(
                (r, idx) => `
              <div style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-size: 12px;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                  <span class="fk-pdp-green-rating-box" style="font-size: 11px; padding: 2px 6px;">${r.rating || 5} ★</span>
                  <strong style="color: #212121; font-size: 13px;">${r.title || "Terrific Purchase"}</strong>
                </div>
                <p style="color: #334155; margin-bottom: 8px; line-height: 1.5;">${r.comment || ""}</p>
                <span style="font-size: 11px; color: #64748b;"><strong>${r.author || "Flipkart Customer"}</strong> · <i class="fas fa-check-circle" style="color: #388e3c;"></i> Certified Buyer</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>

    <!-- Related Products Carousel -->
    ${
      related.length > 0
        ? `
    <section class="product-section" style="margin-top: 16px; margin-bottom: 96px;">
      <div class="section-header">
        <h2 class="section-title" style="font-size: 16px;">Similar Products</h2>
      </div>
      <div class="product-scroll-container">
        ${related.map(p => createProductCardHTML(p)).join("")}
      </div>
    </section>
    `
        : ""
    }

    <!-- Single Sticky Bottom Action Bar (Just Above Bottom Navigation): 50% Dark Blue/Black ADD TO CART + 50% Orange BUY NOW -->
    <div class="fk-pdp-sticky-action-bar">
      <button type="button" class="fk-pdp-sticky-btn fk-pdp-sticky-cart" onclick="addToCart('${product.id}', 1)">
        ADD TO CART
      </button>
      <button type="button" class="fk-pdp-sticky-btn fk-pdp-sticky-buy" onclick="addToCart('${product.id}', 1); openAddressPage();">
        BUY NOW
      </button>
    </div>
  `;

  const pdpWishBtn = document.getElementById("pdp-wish-btn");
  if (pdpWishBtn) {
    pdpWishBtn.onclick = function (e) {
      e.stopPropagation();
      toggleWishlist(product.id, this);
    };
  }

  attachCardEvents();
  showPage("pdp-page-view");
  } catch (err) {
    console.error("Error opening PDP for product:", productId, err);
    showPage("pdp-page-view");
  }
}

function saveProductToDefaultList(productId) {
  const lists = Store.getSavedLists();
  if (lists.length === 0) {
    lists.push({ id: "list-" + Date.now(), name: "My Shopping List", created: "Today", productIds: [productId] });
  } else {
    if (!lists[0].productIds.includes(productId)) {
      lists[0].productIds.unshift(productId);
    }
  }
  Store.saveSavedLists(lists);
  showToast(`Saved to "${lists[0].name}"!`);
}

function switchPDPMainImage(thumbEl, imgSrc, idx = 0) {
  const mainImg = document.getElementById("pdp-main-img");
  if (mainImg) mainImg.src = imgSrc;
  document.querySelectorAll(".pdp-thumb-item").forEach(t => t.classList.remove("active"));
  if (thumbEl) thumbEl.classList.add("active");
  document.querySelectorAll("#pdp-carousel-dots .fk-pdp-carousel-dot").forEach((d, i) => {
    d.classList.toggle("active", i === idx);
  });
}

function switchPDPMainImageByIndex(idx, imgSrc) {
  const thumbs = document.querySelectorAll(".pdp-thumb-item");
  const targetThumb = thumbs[idx] || null;
  const resolvedSrc = imgSrc || (window.__currentPDPGalleryImages && window.__currentPDPGalleryImages[idx]) || "";
  if (resolvedSrc) switchPDPMainImage(targetThumb, resolvedSrc, idx);
}

function shareCurrentPDPProduct(productId) {
  const products = Store.getProducts();
  const product = products.find(p => p.id === productId);
  const title = product ? product.name : "Flipkart Product";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
  }
  showToast(`Product link copied for "${title}"!`);
}

function selectPDPVariant(btnEl, label) {
  document.querySelectorAll(".variant-pill").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  const target = document.getElementById("pdp-selected-variant");
  if (target) target.textContent = label;
  showToast(`Selected variant: ${label}`);
}

function subscribePriceAlert(productId) {
  const products = Store.getProducts();
  const p = products.find(item => item.id === productId);
  if (!p) return;
  Store.addAlert({
    type: "PriceAlert",
    title: `Price-Drop & Stock Alert Subscribed: ${p.name}`,
    message: `Current Special Price: ${formatINR(p.price)}. You will be notified of any flash deals.`
  });
  showToast("Subscribed to Price-Drop & Stock Alerts for this item!");
}

function handleAddQASubmit(e, productId) {
  e.preventDefault();
  const input = document.getElementById("pdp-qa-input");
  if (!input || !input.value.trim()) return;
  Store.addQA(productId, {
    q: input.value.trim(),
    a: "Verified Seller (SuperComNet): Yes, this item is in stock with Flipkart Assured 7-day replacement and brand warranty."
  });
  openProductDetailPage(productId);
  showToast("Your question has been answered!");
}

function handleAddReviewSubmit(e, productId) {
  e.preventDefault();
  const rating = Number(document.getElementById("pdp-rev-rating").value || 5);
  const title = document.getElementById("pdp-rev-title").value.trim();
  const comment = document.getElementById("pdp-rev-comment").value.trim();
  const author = currentCustomer ? currentCustomer.name : "Verified Flipkart Customer";

  Store.addReview(productId, {
    author,
    rating,
    title,
    comment,
    date: "Just now",
    verified: true
  });
  openProductDetailPage(productId);
  showToast("Thank you! Your review has been published.");
}

function checkPincode() {
  const input = document.getElementById("pincode-input");
  const status = document.getElementById("pincode-status");
  if (input && status) {
    if (/^\d{6}$/.test(input.value.trim())) {
      status.textContent = `Delivery to ${input.value.trim()} by Tomorrow, 11 PM | Free`;
      status.style.color = "#388e3c";
    } else {
      status.textContent = "Please enter a valid 6-digit Indian Pincode";
      status.style.color = "#d32f2f";
    }
  }
}

// ================= PRODUCT LISTING PAGE (PLP) & COMBINED FILTERING + PAGINATION =================
let activePLPCategory = "all";
let activePLPSubcategory = null;
let currentPLPFilteredList = [];
let currentPLPDisplayCount = 48;

function openFullCategoriesDirectoryPage(categoryName = "all") {
  activePLPCategory = categoryName || "all";
  activePLPSubcategory = null;
  showPage("plp-page-view");
}

function openCategoryPage(categoryName) {
  filterHomeFeedByCategory(categoryName || "all");
}

function openSubcategoryPage(categoryName, subcategoryName) {
  filterHomeFeedByCategory(categoryName || "all", subcategoryName || "all");
}

function filterByBrand(brandName) {
  handleSearch(brandName);
}

function resetPLPFilters() {
  activePLPCategory = "all";
  activePLPSubcategory = null;
  currentPLPDisplayCount = 48;
  document.querySelectorAll(".plp-brand-cb").forEach(cb => (cb.checked = false));
  const anyPriceRadio = document.querySelector('input[name="price_range"][value="999999"]');
  if (anyPriceRadio) anyPriceRadio.checked = true;
  const allRatingRadio = document.querySelector('input[name="rating_filter"][value="0"]');
  if (allRatingRadio) allRatingRadio.checked = true;
  const assuredCb = document.getElementById("plp-assured-cb");
  if (assuredCb) assuredCb.checked = false;
  openFullCategoriesDirectoryPage("all");
}

function renderPLPGridWithPagination() {
  const plpGrid = document.getElementById("plp-grid");
  const countBadge = document.getElementById("plp-result-count-badge");
  const paginationWrap = document.getElementById("plp-pagination-wrap");
  const paginationInfo = document.getElementById("plp-pagination-info");
  const loadMoreBtn = document.getElementById("plp-load-more-btn");

  if (countBadge) {
    countBadge.textContent = `(Showing ${Math.min(currentPLPDisplayCount, currentPLPFilteredList.length)} of ${currentPLPFilteredList.length} products)`;
  }

  if (!plpGrid) return;

  if (currentPLPFilteredList.length === 0) {
    plpGrid.innerHTML = `
      <div style="grid-column: 1/-1; background: white; padding: 40px; text-align: center; border-radius: 2px;">
        <i class="fas fa-filter" style="font-size: 32px; color: #cbd5e1; margin-bottom: 10px;"></i>
        <h3>No matching products found</h3>
        <p style="font-size: 12px; color: #878787; margin-top: 4px;">Try clearing or adjusting your price and brand filters.</p>
        <button onclick="resetPLPFilters()" style="margin-top: 12px; background: #2874f0; color: white; border: none; padding: 8px 16px; font-weight: 700; border-radius: 2px;">Reset Filters</button>
      </div>
    `;
    if (paginationWrap) paginationWrap.style.display = "none";
  } else {
    const visibleSlice = currentPLPFilteredList.slice(0, currentPLPDisplayCount);
    plpGrid.innerHTML = visibleSlice.map(p => (currentListingViewMode === "list" ? createFlipkartMobileListRowHTML(p) : createProductCardHTML(p))).join("");
    attachCardEvents();

    if (paginationWrap) {
      paginationWrap.style.display = "block";
      if (paginationInfo) {
        paginationInfo.textContent = `Showing 1 – ${visibleSlice.length} of ${currentPLPFilteredList.length} products`;
      }
      if (loadMoreBtn) {
        loadMoreBtn.style.display = visibleSlice.length < currentPLPFilteredList.length ? "inline-block" : "none";
      }
    }
  }
  renderReviewsAcrossAllPages(activePLPCategory);
}

function loadMorePLPProducts() {
  currentPLPDisplayCount += 48;
  renderPLPGridWithPagination();
}

function applyPLPCombinedFilters() {
  const products = Store.getProducts();
  let filtered =
    activePLPCategory === "all"
      ? [...products]
      : products.filter(p => p.category.toLowerCase() === activePLPCategory.toLowerCase());

  if (activePLPSubcategory) {
    const subLower = activePLPSubcategory.toLowerCase();
    const subMatches = filtered.filter(
      p =>
        (p.subcategory && p.subcategory.toLowerCase().includes(subLower)) ||
        p.name.toLowerCase().includes(subLower) ||
        (p.description && p.description.toLowerCase().includes(subLower))
    );
    if (subMatches.length > 0) filtered = subMatches;
  }

  // Price filter
  const selectedPriceRadio = document.querySelector('input[name="price_range"]:checked');
  const maxPrice = selectedPriceRadio ? Number(selectedPriceRadio.value) : 999999;
  filtered = filtered.filter(p => p.price <= maxPrice);

  // Brand filter
  const checkedBrands = Array.from(document.querySelectorAll(".plp-brand-cb:checked")).map(cb =>
    cb.value.toLowerCase()
  );
  if (checkedBrands.length > 0) {
    filtered = filtered.filter(
      p =>
        (p.brand && checkedBrands.includes(p.brand.toLowerCase())) ||
        checkedBrands.some(b => p.name.toLowerCase().includes(b))
    );
  }

  // Rating filter
  const selectedRatingRadio = document.querySelector('input[name="rating_filter"]:checked');
  const minRating = selectedRatingRadio ? Number(selectedRatingRadio.value) : 0;
  if (minRating > 0) {
    filtered = filtered.filter(p => (p.rating || 0) >= minRating);
  }

  // Assured filter
  const assuredCb = document.getElementById("plp-assured-cb");
  if (assuredCb && assuredCb.checked) {
    filtered = filtered.filter(p => p.isAssured);
  }

  currentPLPFilteredList = filtered;
  renderPLPGridWithPagination();
}

function filterProductsByPrice(maxPrice) {
  const radio = document.querySelector(`input[name="price_range"][value="${maxPrice}"]`);
  if (radio) radio.checked = true;
  applyPLPCombinedFilters();
}

function sortPLP(sortBy) {
  if (currentPLPFilteredList.length === 0) {
    applyPLPCombinedFilters();
  }
  const sorted = [...currentPLPFilteredList];

  if (sortBy === "popularity" || sortBy === "relevance") {
    sorted.sort((a, b) => (b.ratingCount || 0) - (a.ratingCount || 0));
  } else if (sortBy === "price-low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (sortBy === "newest") {
    sorted.reverse();
  }

  currentPLPFilteredList = sorted;
  renderPLPGridWithPagination();

  document.querySelectorAll(".sort-btn").forEach(b => b.classList.remove("active"));
  const clicked = document.querySelector(`.sort-btn[data-sort="${sortBy}"]`);
  if (clicked) clicked.classList.add("active");
}

let currentSearchQuery = "";
let currentSearchResultsList = [];
let currentSearchDisplayCount = 24;
let currentSearchSort = "default";
let currentListingViewMode = "list"; // "list" (matches Screenshot 20261106-122501) or "grid"

function toggleListingViewMode() {
  currentListingViewMode = currentListingViewMode === "list" ? "grid" : "list";
  if (currentSearchQuery) {
    renderSearchResultsPage();
  } else if (activeHomeCategoryTab && activeHomeCategoryTab !== "all") {
    renderHomeCategoryFeed(activeHomeCategoryTab, activeHomeSubcategoryFilter);
  }
}

function applyQuickSort(sortKey) {
  currentSearchSort = sortKey;
  if (currentSearchQuery) {
    renderSearchResultsPage();
  } else if (activeHomeCategoryTab && activeHomeCategoryTab !== "all") {
    renderHomeCategoryFeed(activeHomeCategoryTab, activeHomeSubcategoryFilter);
  }
}

function loadMoreSearchResults() {
  currentSearchDisplayCount += 36;
  renderSearchResultsPage();
}

function renderSearchResultsPage() {
  const catFeedContainer = document.getElementById("home-category-feed-container");
  if (!catFeedContainer) return;

  let sorted = [...currentSearchResultsList];
  if (currentSearchSort === "discount") {
    sorted.sort((a, b) => (b.discountPercentage || 0) - (a.discountPercentage || 0));
  } else if (currentSearchSort === "minutes") {
    sorted.sort((a, b) => (b.isLive ? 1 : 0) - (a.isLive ? 1 : 0));
  } else if (currentSearchSort === "trust") {
    sorted.sort((a, b) => (b.isAssured ? 1 : 0) - (a.isAssured ? 1 : 0));
  } else if (currentSearchSort === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (currentSearchSort === "rating") {
    sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  const isSmartphoneQuery = /smartphone|mobile|phone|android|iphone|samsung|motorola|oppo|vivo|xiaomi/i.test(currentSearchQuery);
  const visibleSlice = sorted.slice(0, currentSearchDisplayCount);
  const cart = Store.getCart();
  const cartItemCount = cart.reduce((s, it) => s + (it.quantity || 1), 0);

  catFeedContainer.innerHTML = `
    <div class="fk-search-results-page-wrap">
      <!-- 1. Top Search Bar with Back Arrow & Cart (Screenshot 20261106-122501) -->
      <div class="fk-search-top-sticky-bar">
        <button type="button" class="fk-search-back-btn" onclick="filterHomeFeedByCategory('all')" title="Back to Home">
          <i class="fas fa-arrow-left"></i>
        </button>
        <div class="fk-search-input-pill-box">
          <i class="fas fa-search" style="color: #64748b; font-size: 13px;"></i>
          <input type="text" id="fk-in-results-search-input" value="${currentSearchQuery}" onkeydown="if(event.key==='Enter') handleSearch(this.value)">
          <button type="button" onclick="document.getElementById('fk-in-results-search-input').value=''; document.getElementById('fk-in-results-search-input').focus();" style="background:none; border:none; color:#94a3b8; font-size:12px; cursor:pointer;"><i class="fas fa-times-circle"></i></button>
        </div>
        <button type="button" class="fk-search-cart-btn" onclick="openCartPage()" title="Cart">
          <i class="fas fa-shopping-cart"></i>
          <span class="fk-search-cart-badge">${cartItemCount}</span>
        </button>
      </div>

      <!-- 2. Sticky Quick Filter Pills Strip (Screenshot 20261106-122501) -->
      <div class="fk-quick-filter-strip">
        <button type="button" class="fk-filter-pill-btn ${currentSearchSort === 'default' ? 'active' : ''}" onclick="applyQuickSort('default')">
          <i class="fas fa-sliders-h"></i> Sort &amp; Filter
        </button>
        <button type="button" class="fk-filter-pill-btn ${currentSearchSort === 'discount' ? 'active' : ''}" onclick="applyQuickSort('discount')">
          🎆 Top Sale Discounts
        </button>
        <button type="button" class="fk-filter-pill-btn ${currentSearchSort === 'minutes' ? 'active' : ''}" onclick="applyQuickSort('minutes')">
          <i class="fas fa-motorcycle"></i> Get in <span class="fk-minutes-pink">Minutes</span>
        </button>
        <button type="button" class="fk-filter-pill-btn ${currentSearchSort === 'trust' ? 'active' : ''}" onclick="applyQuickSort('trust')">
          <i class="fas fa-shield-alt"></i> Trust Shield
        </button>
        <button type="button" class="fk-filter-pill-btn ${currentSearchSort === 'price-asc' ? 'active' : ''}" onclick="applyQuickSort('price-asc')">
          Price: Low to High
        </button>
        <button type="button" class="fk-filter-pill-btn ${currentSearchSort === 'rating' ? 'active' : ''}" onclick="applyQuickSort('rating')">
          ⭐ 4★ &amp; above
        </button>
        <button type="button" class="fk-filter-pill-btn" onclick="toggleListingViewMode()">
          <i class="${currentListingViewMode === 'list' ? 'fas fa-th-large' : 'fas fa-bars'}"></i> ${currentListingViewMode === 'list' ? 'Grid View' : 'List View'}
        </button>
      </div>

      <!-- 3. Sponsored Festive Hero Banner Card (Screenshot 20261106-122501) -->
      ${isSmartphoneQuery || currentSearchQuery === "" ? `
        <div class="fk-sponsored-festive-card" onclick="openProductDetailPage('prod-ai-nova-2-power')">
          <div class="fk-ad-label-pill left">AD</div>
          <div class="fk-ad-label-pill right">AD</div>
          <div class="fk-sf-content">
            <div class="fk-sf-left">
              <div class="fk-sf-badge-row">
                <span class="fk-sf-spec">48MP Sony IMX582 Camera</span>
                <span class="fk-sf-spec">7000mAh Battery</span>
              </div>
              <h3 class="fk-sf-title">Ai<sup>+</sup> Nova 2 Power <sup>5G</sup></h3>
              <p class="fk-sf-sub">The Perfect Festive Gift</p>
              <span class="fk-sf-offers-tag">*Incl. All Offers</span>
            </div>
            <div class="fk-sf-right">
              <img src="${getAccurateProductStudioImage({ id: 'prod-ai-nova-2-power', name: 'Ai+ Nova 2 Power 5G (Electric Blue, 128 GB)', brand: 'Ai+', category: 'Mobiles' }, 0)}" alt="Ai+ Nova 2 Power 5G" class="fk-sf-gift-img">
            </div>
          </div>
          <div class="fk-sf-bottom-bar">
            <span class="fk-sf-price-text">From ₹749* | Buy Now</span>
            <button class="fk-sf-circle-arrow"><i class="fas fa-arrow-right"></i></button>
          </div>
        </div>
      ` : ''}

      <!-- Results Count Strip -->
      <div style="padding: 10px 14px 4px; display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: #64748b;">
        <span>Showing <strong>${visibleSlice.length}</strong> of <strong>${sorted.length}</strong> Flipkart Assured products</span>
        <span style="font-weight: 700; color: #16a34a;">All Slashed Under ₹900</span>
      </div>

      <!-- 4. Product Cards Container (List or Grid) -->
      ${currentListingViewMode === "list" ? `
        <div class="fk-mobile-products-list-wrap">
          ${visibleSlice.map(p => createFlipkartMobileListRowHTML(p)).join("")}
        </div>
      ` : `
        <div class="plp-grid" style="padding: 12px;">
          ${visibleSlice.map(p => createProductCardHTML(p)).join("")}
        </div>
      `}

      <!-- 5. Load More Products Pagination -->
      ${visibleSlice.length < sorted.length ? `
        <div class="fk-load-more-wrap">
          <button type="button" class="fk-load-more-btn" onclick="loadMoreSearchResults()">
            Load More Products (${visibleSlice.length} of ${sorted.length}) <i class="fas fa-chevron-down"></i>
          </button>
        </div>
      ` : `
        <div style="text-align: center; padding: 24px; color: #64748b; font-size: 12.5px;">
          <i class="fas fa-check-circle" style="color: #16a34a; margin-right: 6px;"></i> You have viewed all ${sorted.length} matching products from our 10,000+ catalogue.
        </div>
      `}
    </div>
  `;

  attachCardEvents();
}

// ================= SEARCH, AUTOCOMPLETE, SEARCH HISTORY & VOICE SEARCH =================
function handleSearch(query) {
  if (!query || query.trim() === "") return;
  const cleanQuery = query.trim();
  Store.addSearchHistory(cleanQuery);

  currentSearchQuery = cleanQuery;
  currentSearchDisplayCount = 24;
  currentSearchSort = "default";

  const products = Store.getProducts();
  const q = cleanQuery.toLowerCase();

  currentSearchResultsList = products.filter(
    p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.subcategory && p.subcategory.toLowerCase().includes(q)) ||
      (p.brand && p.brand.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q))
  );

  document.querySelectorAll(".page-view").forEach(p => (p.style.display = "none"));
  const homeView = document.getElementById("homepage-view");
  if (homeView) homeView.style.display = "block";
  const forYouContainer = document.getElementById("home-for-you-feed-container");
  const catFeedContainer = document.getElementById("home-category-feed-container");
  if (forYouContainer) forYouContainer.style.display = "none";
  if (catFeedContainer) {
    catFeedContainer.style.display = "block";
    renderSearchResultsPage();
  }
  syncBottomNavHighlight("home");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startVoiceSearch() {
  const btn = document.getElementById("voice-search-btn");
  const input = document.getElementById("main-search-input");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    if (btn) btn.classList.add("listening");
    showToast("Listening... Speak a product, brand, or category name");

    recognition.onresult = function (event) {
      const transcript = event.results[0][0].transcript;
      if (input) input.value = transcript;
      if (btn) btn.classList.remove("listening");
      handleSearch(transcript);
    };
    recognition.onerror = function () {
      if (btn) btn.classList.remove("listening");
      showToast("Voice recognition unavailable in this browser frame. Try typing your search.");
    };
    recognition.onend = function () {
      if (btn) btn.classList.remove("listening");
    };
    recognition.start();
  } else {
    const sampleQueries = ["iPhone 16 Pro Max", "Samsung Galaxy S24 Ultra", "Sony PlayStation 5", "MacBook Air M3", "LG OLED TV"];
    const picked = sampleQueries[Math.floor(Math.random() * sampleQueries.length)];
    if (input) input.value = picked;
    showToast(`Voice Search: "${picked}"`);
    handleSearch(picked);
  }
}

function initSearchAutocomplete() {
  const searchInput = document.getElementById("main-search-input");
  const dropdown = document.getElementById("search-autocomplete-dropdown");
  const form = document.getElementById("main-search-form");

  if (!searchInput || !dropdown) return;

  function renderDefaultSearchSuggestions() {
    const history = Store.getSearchHistory();
    const popular = ["iPhone 16 Pro Max", "Samsung S24 Ultra", "Gaming Laptops", "Men's Ethnic Kurta", "Air Conditioners", "Protein Supplements"];
    dropdown.innerHTML = `
      <div style="padding: 8px 14px; font-size: 11px; font-weight: 700; color: #878787; background: #f8fafc; border-bottom: 1px solid #f0f0f0; display: flex; justify-content: space-between;">
        <span><i class="fas fa-history"></i> RECENT SEARCHES</span>
        <span><i class="fas fa-fire" style="color: #f97316;"></i> POPULAR TODAY</span>
      </div>
      ${history
        .slice(0, 4)
        .map(
          term => `
        <div class="search-suggestion-item" data-term="${term}">
          <i class="fas fa-history" style="color: #94a3b8; font-size: 14px; width: 28px; text-align: center;"></i>
          <div class="search-suggestion-info">
            <div class="search-suggestion-title">${term}</div>
            <div class="search-suggestion-category">Recent Search</div>
          </div>
        </div>
      `
        )
        .join("")}
      <div style="padding: 8px 14px; display: flex; gap: 6px; flex-wrap: wrap; border-top: 1px solid #f0f0f0;">
        ${popular
          .map(
            tag =>
              `<span class="search-quick-tag" data-term="${tag}" style="background: #f1f5f9; color: #2874f0; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 12px; cursor: pointer;">Trending: ${tag}</span>`
          )
          .join("")}
      </div>
    `;
    dropdown.classList.add("show");

    dropdown.querySelectorAll("[data-term]").forEach(el => {
      el.onclick = function () {
        const term = this.getAttribute("data-term");
        searchInput.value = term;
        dropdown.classList.remove("show");
        handleSearch(term);
      };
    });
  }

  searchInput.addEventListener("focus", function () {
    if (this.value.trim().length === 0) {
      renderDefaultSearchSuggestions();
    }
  });

  searchInput.addEventListener("input", function () {
    const query = this.value.trim().toLowerCase();
    if (query.length < 1) {
      renderDefaultSearchSuggestions();
      return;
    }

    const products = Store.getProducts();
    const matches = products
      .filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          (p.subcategory && p.subcategory.toLowerCase().includes(query)) ||
          (p.brand && p.brand.toLowerCase().includes(query))
      )
      .slice(0, 8);

    if (matches.length > 0) {
      dropdown.innerHTML = matches
        .map(
          p => `
        <div class="search-suggestion-item" data-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" onerror="handleImageError(this, '${p.category}')">
          <div class="search-suggestion-info">
            <div class="search-suggestion-title">${p.name}</div>
            <div class="search-suggestion-category">in ${p.category} · ${p.brand || "Flipkart Assured"}</div>
          </div>
          <div class="search-suggestion-price">${formatINR(p.price)}</div>
        </div>
      `
        )
        .join("");

      dropdown.classList.add("show");

      dropdown.querySelectorAll(".search-suggestion-item").forEach(item => {
        item.onclick = function () {
          const id = this.getAttribute("data-id");
          dropdown.classList.remove("show");
          openProductDetailPage(id);
        };
      });
    } else {
      dropdown.classList.remove("show");
    }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-section")) {
      dropdown.classList.remove("show");
    }
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      dropdown.classList.remove("show");
      handleSearch(searchInput.value);
    });
  }
}

// ================= CART & CHECKOUT CALCULATIONS (WITH 90% FESTIVAL REDUCTION) =================
let appliedCouponCode = null;

function calculateCartTotals() {
  const cart = Store.getCart();
  const settings = Store.getSettings();
  const coupons = Store.getCoupons();

  const totalRefPrice = roundMoney(
    cart.reduce((acc, i) => acc + (i.referenceSellingPrice || i.originalPrice || i.price * 10) * i.quantity, 0)
  );
  const totalSelling = roundMoney(cart.reduce((acc, i) => acc + i.price * i.quantity, 0));
  const promo90Savings = roundMoney(Math.max(0, totalRefPrice - totalSelling));

  let couponDiscount = 0;
  if (appliedCouponCode) {
    const matchedCoupon = coupons.find(c => c.code.toUpperCase() === appliedCouponCode.toUpperCase());
    if (matchedCoupon) {
      couponDiscount = roundMoney(totalSelling * (matchedCoupon.discountPercent / 100));
    }
  }

  const deliveryFee = totalSelling >= (settings.freeDeliveryThreshold || 499) ? 0 : Number(settings.deliveryFee || 40);
  const packagingFee = Number(settings.packagingFee || 29);
  const finalTotal = roundMoney(Math.max(0, totalSelling - couponDiscount + deliveryFee + packagingFee));
  const totalSavings = roundMoney(promo90Savings + couponDiscount);

  return {
    cart,
    totalRefPrice,
    totalSelling,
    promo90Savings,
    couponDiscount,
    deliveryFee,
    packagingFee,
    finalTotal,
    totalSavings
  };
}

function openCartPage() {
  renderCartPage();
  showPage("cart-page-view");
}

function setCartItemQuantity(productId, newQty) {
  const parsed = parseInt(newQty, 10);
  if (isNaN(parsed) || parsed < 1) return;
  const cart = Store.getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity = parsed;
    Store.saveCart(cart);
    renderCartPage();
    showToast(`Updated quantity to ${parsed}`);
  }
}

function saveCartItemForLater(productId) {
  const cart = Store.getCart();
  const idx = cart.findIndex(i => i.id === productId);
  if (idx === -1) return;
  const [removed] = cart.splice(idx, 1);
  Store.saveCart(cart);

  const savedList = Store.getSavedForLater();
  if (!savedList.some(s => s.id === removed.id)) {
    savedList.unshift(removed);
    Store.saveSavedForLater(savedList);
  }
  renderCartPage();
  showToast(`"${removed.name.slice(0, 28)}..." saved for later`);
}

function moveSavedToCart(productId) {
  const savedList = Store.getSavedForLater();
  const idx = savedList.findIndex(i => i.id === productId);
  if (idx === -1) return;
  const [item] = savedList.splice(idx, 1);
  Store.saveSavedForLater(savedList);

  const cart = Store.getCart();
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  Store.saveCart(cart);
  renderCartPage();
  showToast(`Moved "${item.name.slice(0, 28)}..." back to your Cart`);
}

function removeSavedForLater(productId) {
  const savedList = Store.getSavedForLater().filter(i => i.id !== productId);
  Store.saveSavedForLater(savedList);
  renderCartPage();
  showToast("Removed from Saved for Later");
}

function renderCartPage() {
  const container = document.getElementById("cart-items-container");
  const savedContainer = document.getElementById("cart-saved-later-container");
  const priceDetailsContainer = document.getElementById("cart-price-details");
  const stickyBottomBar = document.getElementById("cart-sticky-bottom-bar");
  const stickyMrpEl = document.getElementById("cart-sticky-mrp-amt");
  const stickyTotalEl = document.getElementById("cart-sticky-total-amt");
  const countPillEl = document.getElementById("cart-header-item-count-pill");

  if (!container || !priceDetailsContainer) return;

  const {
    cart,
    totalRefPrice,
    totalSelling,
    promo90Savings,
    couponDiscount,
    deliveryFee,
    finalTotal,
    totalSavings
  } = calculateCartTotals();

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  if (countPillEl) {
    countPillEl.textContent = `${totalItemsCount} ${totalItemsCount === 1 ? "item" : "items"}`;
  }

  const selectedAddrObj = getSelectedAddressObject();
  const fullCartDeliveryAddress = selectedAddrObj
    ? formatAddressDisplayString(selectedAddrObj)
    : "Add a delivery address";
  const selectedAddrType = selectedAddrObj ? selectedAddrObj.type || "HOME" : "";

  // Render Saved For Later section if any items exist
  const savedForLater = Store.getSavedForLater();
  if (savedContainer) {
    if (savedForLater.length === 0) {
      savedContainer.innerHTML = "";
    } else {
      savedContainer.innerHTML = `
        <div class="fk-cart-saved-section">
          <div class="fk-cart-saved-header">Saved For Later (${savedForLater.length})</div>
          ${savedForLater
            .map(item => {
              const refP = item.referenceSellingPrice || item.originalPrice || item.price * 2;
              const discPct = item.discountPercentage || Math.max(15, Math.round(((refP - item.price) / refP) * 100));
              return `
              <div class="fk-cart-item-card fk-saved-item-card">
                <div class="fk-cart-item-top">
                  <div class="fk-cart-item-left-col">
                    <img src="${item.image}" alt="${item.name}" class="fk-cart-item-thumb" onclick="openProductDetailPage('${item.id}')" onerror="handleImageError(this, '${item.category || "Electronics"}')">
                  </div>
                  <div class="fk-cart-item-right-col">
                    <h4 class="fk-cart-item-title" onclick="openProductDetailPage('${item.id}')">${item.name}</h4>
                    <div class="fk-cart-item-seller">Seller: SuperComNet <span class="fk-assured-inline"><i class="fas fa-shield-alt"></i> Assured</span></div>
                    <div class="fk-cart-price-row">
                      <span class="fk-cart-price-bold">${formatINR(item.price)}</span>
                      <span class="fk-cart-price-strike">${formatINR(refP)}</span>
                      <span class="fk-cart-price-disc">${discPct}% Off</span>
                    </div>
                  </div>
                </div>
                <div class="fk-cart-item-actions-bar">
                  <button type="button" class="fk-cart-action-btn" onclick="moveSavedToCart('${item.id}')">
                    <i class="fas fa-shopping-cart"></i> Move to cart
                  </button>
                  <button type="button" class="fk-cart-action-btn fk-cart-remove-action" onclick="removeSavedForLater('${item.id}')">
                    <i class="far fa-trash-alt"></i> Remove
                  </button>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      `;
    }
  }

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="fk-cart-delivery-card">
        <div class="fk-cart-delivery-info">
          <div class="fk-cart-deliver-line">
            Deliver to: <strong>${fullCartDeliveryAddress}</strong>
            ${selectedAddrType ? `<span class="fk-cart-addr-type-badge">${selectedAddrType}</span>` : ""}
          </div>
        </div>
        <button type="button" class="fk-cart-change-btn" onclick="openAddressPage()">${selectedAddrObj ? "Change" : "Add"}</button>
      </div>
      <div class="fk-cart-empty-card">
        <i class="fas fa-shopping-basket fk-cart-empty-icon"></i>
        <h3>Your Flipkart Cart is empty!</h3>
        <p>Add items from our under-₹2,000 blockbuster deals or restore sample cart items.</p>
        <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 16px;">
          <button type="button" onclick="showPage('home')" class="fk-cart-shop-now-btn">Shop Now</button>
          <button type="button" onclick="localStorage.removeItem('fk_cart'); localStorage.removeItem('fk_cart_seeded_v9'); renderCartPage(); Store.updateCounters();" class="fk-cart-restore-btn">Load Sample Cart Items</button>
        </div>
      </div>
    `;
    priceDetailsContainer.innerHTML = "";
    if (stickyBottomBar) stickyBottomBar.style.display = "none";
    return;
  }

  if (stickyBottomBar) stickyBottomBar.style.display = "flex";
  if (stickyMrpEl) stickyMrpEl.textContent = formatINR(totalRefPrice);
  if (stickyTotalEl) stickyTotalEl.textContent = formatINR(finalTotal);

  container.innerHTML =
    `
    <!-- White Delivery Info Card -->
    <div class="fk-cart-delivery-card">
      <div class="fk-cart-delivery-info">
        <div class="fk-cart-deliver-line">
          Deliver to: <strong>${fullCartDeliveryAddress}</strong>
          ${selectedAddrType ? `<span class="fk-cart-addr-type-badge">${selectedAddrType}</span>` : ""}
        </div>
      </div>
      <button type="button" class="fk-cart-change-btn" onclick="openAddressPage()">${selectedAddrObj ? "Change" : "Add"}</button>
    </div>
  ` +
    cart
      .map(item => {
        const unitRef = item.referenceSellingPrice || item.originalPrice || Math.round(item.price * 2.2);
        const linePrice = roundMoney(item.price * item.quantity);
        const lineRef = roundMoney(unitRef * item.quantity);
        const discPct = item.discountPercentage || Math.max(15, Math.round(((lineRef - linePrice) / lineRef) * 100));
        const qtyOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
          .map(n => `<option value="${n}" ${item.quantity === n ? "selected" : ""}>Qty: ${n}</option>`)
          .join("");

        return `
      <div class="fk-cart-item-card">
        <div class="fk-cart-item-top">
          <!-- Left Column: Product Image + Qty: 1 ▼ Selector -->
          <div class="fk-cart-item-left-col">
            <img src="${item.image}" alt="${item.name}" class="fk-cart-item-thumb" onclick="openProductDetailPage('${item.id}')" onerror="handleImageError(this, '${item.category || "Electronics"}')">
            <div class="fk-cart-qty-select-wrap">
              <select class="fk-cart-qty-select" aria-label="Select Quantity" onchange="setCartItemQuantity('${item.id}', this.value)">
                ${qtyOptions}
              </select>
            </div>
          </div>

          <!-- Right Column: Title, Seller Name, Price, Original Price, Discount % -->
          <div class="fk-cart-item-right-col">
            <h4 class="fk-cart-item-title" onclick="openProductDetailPage('${item.id}')">${item.name}</h4>
            <div class="fk-cart-item-seller">
              Seller: SuperComNet · <span class="fk-assured-inline"><i class="fas fa-check-circle"></i> f-Assured</span>
            </div>
            <div class="fk-cart-price-row">
              <span class="fk-cart-price-bold">${formatINR(linePrice)}</span>
              <span class="fk-cart-price-strike">${formatINR(lineRef)}</span>
              <span class="fk-cart-price-disc">${discPct}% Off</span>
            </div>
            <div class="fk-cart-delivery-eta">
              <i class="fas fa-truck" style="color: #16a34a;"></i> Delivery by Tomorrow, 11 PM · <span style="color: #16a34a; font-weight: 700;">FREE</span>
            </div>
          </div>
        </div>

        <!-- Bottom Item Action Buttons: Save for later & Remove -->
        <div class="fk-cart-item-actions-bar">
          <button type="button" class="fk-cart-action-btn" onclick="saveCartItemForLater('${item.id}')">
            <i class="far fa-bookmark"></i> Save for later
          </button>
          <button type="button" class="fk-cart-action-btn fk-cart-remove-action" onclick="removeFromCart('${item.id}')">
            <i class="far fa-trash-alt"></i> Remove
          </button>
        </div>
      </div>
    `;
      })
      .join("");

  const combinedDiscount = roundMoney(promo90Savings + couponDiscount);

  priceDetailsContainer.innerHTML = `
    <div class="fk-cart-grey-price-card">
      <div class="fk-cart-price-header">Price Details</div>

      <div class="fk-cart-coupon-strip">
        <input type="text" placeholder="Have a coupon? (FKFIRST / BIGSAVE / SUPER90)" id="cart-coupon-input" class="fk-cart-coupon-input" value="${appliedCouponCode || ""}">
        <button type="button" class="fk-cart-coupon-btn" onclick="applyCouponCode()">Apply</button>
      </div>

      <div class="fk-cart-price-line">
        <span>Price (${totalItemsCount} ${totalItemsCount === 1 ? "item" : "items"})</span>
        <span>${formatINR(totalRefPrice)}</span>
      </div>
      <div class="fk-cart-price-line fk-green-line">
        <span>Discount ${appliedCouponCode ? `(+ ${appliedCouponCode})` : ""}</span>
        <span>− ${formatINR(combinedDiscount)}</span>
      </div>
      <div class="fk-cart-price-line">
        <span>Delivery Charges</span>
        <span class="${deliveryFee === 0 ? "fk-green-line" : ""}">${deliveryFee === 0 ? "<s style='color:#94a3b8;font-weight:400;margin-right:4px;'>₹40</s> FREE" : formatINR(deliveryFee)}</span>
      </div>

      <div class="fk-cart-price-total-line">
        <span>Total Amount</span>
        <span>${formatINR(finalTotal)}</span>
      </div>

      <div class="fk-cart-savings-callout">
        <i class="fas fa-tag"></i> You will save <strong>${formatINR(totalSavings)}</strong> on this order
      </div>
    </div>

    <div class="fk-cart-trust-strip">
      <i class="fas fa-shield-alt"></i>
      <span>Safe and Secure Payments. Easy 7-day returns. 100% Authentic Flipkart Assured products.</span>
    </div>
  `;
}

function applyCouponCode() {
  const input = document.getElementById("cart-coupon-input");
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  const coupons = Store.getCoupons();
  const found = coupons.find(c => c.code.toUpperCase() === code);

  if (found) {
    appliedCouponCode = found.code.toUpperCase();
    showToast(`Coupon ${appliedCouponCode} (${found.discountPercent}% off) applied!`);
    renderCartPage();
  } else {
    showToast("Invalid Coupon. Try 'FKFIRST', 'BIGSAVE', or 'SUPER90'");
  }
}

// ================= DELIVERY ADDRESS PAGE (AddressPage) & ADD NEW ADDRESS FORM =================
const SAVED_ADDRESSES_KEY = "fk_saved_addresses_v4";
const SELECTED_ADDRESS_ID_KEY = "fk_selected_address_id_v4";

function getDefaultSavedAddresses() {
  return [];
}

function getSavedAddressesList() {
  try {
    const raw = localStorage.getItem(SAVED_ADDRESSES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          a =>
            a &&
            a.id !== "addr-default-1" &&
            a.id !== "addr-default" &&
            a.addressLine !== "Flat 402, Sunshine Residency"
        );
      }
    }
  } catch (e) {}
  return [];
}

function saveAddressesList(list) {
  localStorage.setItem(SAVED_ADDRESSES_KEY, JSON.stringify(list));
  if (currentCustomer) {
    currentCustomer.addresses = list;
    localStorage.setItem("fk_current_user", JSON.stringify(currentCustomer));
  }
}

function getSelectedAddressId() {
  const list = getSavedAddressesList();
  if (list.length === 0) {
    return "";
  }
  const savedId = localStorage.getItem(SELECTED_ADDRESS_ID_KEY);
  if (savedId && list.some(a => a.id === savedId)) {
    return savedId;
  }
  const firstId = list[0].id;
  localStorage.setItem(SELECTED_ADDRESS_ID_KEY, firstId);
  return firstId;
}

function setSelectedAddressId(addrId) {
  localStorage.setItem(SELECTED_ADDRESS_ID_KEY, addrId);
}

function getSelectedAddressObject() {
  const list = getSavedAddressesList();
  if (list.length === 0) return null;
  const selId = getSelectedAddressId();
  return list.find(a => a.id === selId) || list[0] || null;
}

function formatAddressDisplayString(addr) {
  if (!addr) {
    return "No saved address selected";
  }
  const parts = [
    addr.name,
    addr.addressLine,
    addr.locality,
    addr.city,
    addr.pincode
  ].filter(Boolean);
  return parts.join(", ");
}

function openAddressPage() {
  renderAddressPageCards();
  showPage("address-page-view");
}

function renderAddressPageCards() {
  const listEl = document.getElementById("address-page-cards-list");
  if (!listEl) return;

  const addresses = getSavedAddressesList();
  const selectedId = getSelectedAddressId();

  if (addresses.length === 0) {
    listEl.innerHTML = `
      <div class="fk-empty-saved-addresses-box">
        <div class="fk-empty-addr-icon"><i class="fas fa-map-marker-alt"></i></div>
        <h4>No saved addresses found</h4>
        <p>Add a new delivery address using the "+ Add a new address" button above to continue with your order.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = addresses
    .map(addr => {
      const isSelected = addr.id === selectedId;
      const fullFormatted = [addr.name, addr.addressLine, addr.locality, addr.city, addr.pincode]
        .filter(Boolean)
        .join(", ");
      const badgeLabel = (addr.type || "HOME").toUpperCase();

      return `
      <div class="fk-addr-card ${isSelected ? "selected" : ""}" onclick="selectSavedAddressCard('${addr.id}')">
        <div class="fk-addr-card-left">
          <input
            type="radio"
            name="fk_delivery_addr_radio"
            class="fk-addr-radio-input"
            value="${addr.id}"
            ${isSelected ? "checked" : ""}
            onchange="selectSavedAddressCard('${addr.id}')"
          />
        </div>
        <div class="fk-addr-card-body">
          <div class="fk-addr-card-top-row">
            <div class="fk-addr-name-tag-group">
              <span class="fk-addr-person-name">${addr.name}</span>
              <span class="fk-addr-type-tag">${badgeLabel}</span>
            </div>
            <div class="fk-addr-card-actions" onclick="event.stopPropagation();">
              <button type="button" class="fk-addr-icon-btn fk-addr-edit-btn" onclick="openAddAddressForm('${addr.id}')" title="Edit Address" aria-label="Edit Address">
                <i class="fas fa-pen"></i>
              </button>
              <button type="button" class="fk-addr-icon-btn fk-addr-delete-btn" onclick="deleteSavedAddressCard('${addr.id}', event)" title="Delete Address" aria-label="Delete Address">
                <i class="far fa-trash-alt"></i>
              </button>
            </div>
          </div>

          <p class="fk-addr-full-line">${fullFormatted}</p>
          <div class="fk-addr-phone-line">Mobile: <strong>${addr.mobile || ""}</strong></div>
        </div>
      </div>
    `;
    })
    .join("");
}

function selectSavedAddressCard(addrId) {
  setSelectedAddressId(addrId);
  renderAddressPageCards();
  renderCartPage();
}

function deleteSavedAddressCard(addrId, event) {
  if (event) event.stopPropagation();
  let list = getSavedAddressesList();
  list = list.filter(a => a.id !== addrId);
  saveAddressesList(list);
  if (list.length === 0) {
    setSelectedAddressId("");
  } else if (getSelectedAddressId() === addrId) {
    setSelectedAddressId(list[0].id);
  }
  renderAddressPageCards();
  renderCartPage();
  showToast("Address removed from saved addresses.");
}

function openAddAddressForm(editAddrId = null) {
  const form = document.getElementById("fk-add-address-form");
  const headingEl = document.getElementById("add-address-form-heading");
  const editIdInput = document.getElementById("addr-form-edit-id");

  if (form) form.reset();

  if (editAddrId) {
    const list = getSavedAddressesList();
    const found = list.find(a => a.id === editAddrId);
    if (found) {
      if (headingEl) headingEl.textContent = "Edit Delivery Address";
      if (editIdInput) editIdInput.value = found.id;
      document.getElementById("addr-form-name").value = found.name || "";
      document.getElementById("addr-form-mobile").value = found.mobile || "";
      document.getElementById("addr-form-pincode").value = found.pincode || "";
      document.getElementById("addr-form-locality").value = found.locality || "";
      document.getElementById("addr-form-address").value = found.addressLine || "";
      document.getElementById("addr-form-city").value = found.city || "";
      const stateEl = document.getElementById("addr-form-state");
      if (stateEl && found.state) stateEl.value = found.state;
      const typeVal = (found.type || "HOME").toUpperCase();
      const radio = document.querySelector(`input[name="addr_form_type"][value="${typeVal}"]`);
      if (radio) radio.checked = true;
    }
  } else {
    if (headingEl) headingEl.textContent = "Add a new address";
    if (editIdInput) editIdInput.value = "";
  }

  showPage("add-address-form-view");
}

function handleSaveNewAddressForm(e) {
  e.preventDefault();

  const editId = (document.getElementById("addr-form-edit-id")?.value || "").trim();
  const name = (document.getElementById("addr-form-name")?.value || "").trim();
  const mobile = (document.getElementById("addr-form-mobile")?.value || "").trim();
  const pincode = (document.getElementById("addr-form-pincode")?.value || "").trim();
  const locality = (document.getElementById("addr-form-locality")?.value || "").trim();
  const addressLine = (document.getElementById("addr-form-address")?.value || "").trim();
  const city = (document.getElementById("addr-form-city")?.value || "").trim();
  const state = (document.getElementById("addr-form-state")?.value || "Telangana").trim();
  const typeRadio = document.querySelector('input[name="addr_form_type"]:checked');
  const type = typeRadio ? typeRadio.value.toUpperCase() : "HOME";

  if (!name || !mobile || !pincode || !locality || !addressLine || !city) {
    showToast("Please fill in all required address fields.");
    return;
  }

  if (mobile.length !== 10) {
    showToast("Please enter a valid 10-digit mobile number.");
    return;
  }

  if (pincode.length !== 6) {
    showToast("Please enter a valid 6-digit Pincode.");
    return;
  }

  const list = getSavedAddressesList();

  if (editId) {
    const idx = list.findIndex(a => a.id === editId);
    if (idx !== -1) {
      list[idx] = {
        ...list[idx],
        name,
        mobile,
        pincode,
        locality,
        addressLine,
        city,
        state,
        type
      };
      saveAddressesList(list);
      setSelectedAddressId(editId);
      showToast("Address updated and selected for delivery!");
    }
  } else {
    const newId = "addr-" + Date.now();
    const newAddr = {
      id: newId,
      name,
      mobile,
      pincode,
      locality,
      addressLine,
      city,
      state,
      type
    };
    list.push(newAddr);
    saveAddressesList(list);
    setSelectedAddressId(newId);
    showToast("New address saved and selected!");
  }

  renderCartPage();
  openAddressPage();
}

function proceedFromAddressToPayment() {
  const list = getSavedAddressesList();
  if (list.length === 0) {
    showToast("Please add a delivery address first.");
    openAddAddressForm();
    return;
  }
  openCheckoutPage();
}

// ================= CHECKOUT FLOW & DYNAMIC UPI QR CODE PAYMENT =================
let upiQrGenerationTimer = null;

function openCheckoutPage() {
  const cart = Store.getCart();
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }
  renderCheckoutAddresses();
  renderCheckoutSummary();
  showPage("checkout-page-view");

  // Ensure UPI radio is selected by default and generate dynamic QR code for exact cart total
  const upiRadio = document.querySelector('input[name="payment_mode"][value="UPI (QR Code)"]');
  if (upiRadio) upiRadio.checked = true;
  handlePaymentModeChange();
}

function renderCheckoutAddresses() {
  const container = document.getElementById("checkout-addresses-list");
  if (!container) return;

  const addresses = getSavedAddressesList();
  const selectedId = getSelectedAddressId();

  if (addresses.length === 0) {
    container.innerHTML = `
      <div style="padding: 14px; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 6px; text-align: center;">
        <p style="font-size: 13px; color: #475569; margin-bottom: 8px;">No saved addresses found.</p>
        <button type="button" onclick="openAddAddressForm()" style="background: #2874f0; color: white; border: none; padding: 8px 16px; border-radius: 4px; font-size: 12px; font-weight: 700; cursor: pointer;">+ Add Delivery Address</button>
      </div>
    `;
    return;
  }

  container.innerHTML = addresses
    .map(a => {
      const isSel = a.id === selectedId;
      const fullStr = formatAddressDisplayString(a);
      return `
    <label onclick="setSelectedAddressId('${a.id}'); renderCheckoutAddresses();" style="display: block; padding: 12px; background: ${isSel ? "#f0f5ff" : "white"}; border: 1.5px solid ${isSel ? "#2874f0" : "#e0e0e0"}; border-radius: 6px; margin-bottom: 10px; cursor: pointer;">
      <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 4px;">
        <input type="radio" name="selected_addr" value="${fullStr}" ${isSel ? "checked" : ""}>
        <strong style="font-size: 14px;">${a.name}</strong>
        <span style="background: #e2e8f0; color: #475569; padding: 2px 7px; font-size: 10px; border-radius: 3px; font-weight: 800;">${a.type || "HOME"}</span>
        <span style="font-size: 12px; color: #555;">${a.mobile || ""}</span>
      </div>
      <p style="font-size: 13px; color: #334155; margin-left: 22px;">Deliver to: <strong>${fullStr}</strong></p>
    </label>
  `;
    })
    .join("");
}

function getCheckoutGrandTotal() {
  const totals = calculateCartTotals();
  const expressRadio = document.querySelector('input[name="delivery_speed"][value="express"]');
  const expressFee = expressRadio && expressRadio.checked ? 49 : 0;
  const grandTotal = roundMoney(totals.finalTotal + expressFee);
  return { totals, expressFee, grandTotal };
}

function renderCheckoutSummary() {
  const summaryEl = document.getElementById("checkout-price-summary");
  if (!summaryEl) return;

  const { totals, expressFee, grandTotal } = getCheckoutGrandTotal();
  const totalItemsCount = totals.cart.reduce((a, b) => a + b.quantity, 0);
  const combinedDiscount = roundMoney(totals.promo90Savings + totals.couponDiscount);

  summaryEl.innerHTML = `
    <div class="fk-cart-grey-price-card">
      <div class="fk-cart-price-header">Price Details</div>
      <div class="fk-cart-price-line">
        <span>Price (${totalItemsCount} ${totalItemsCount === 1 ? "item" : "items"})</span>
        <span>${formatINR(totals.totalRefPrice)}</span>
      </div>
      <div class="fk-cart-price-line fk-green-line">
        <span>Discount ${appliedCouponCode ? `(+ ${appliedCouponCode})` : ""}</span>
        <span>− ${formatINR(combinedDiscount)}</span>
      </div>
      <div class="fk-cart-price-line">
        <span>Delivery Charges</span>
        <span class="${expressFee === 0 && totals.deliveryFee === 0 ? "fk-green-line" : ""}">${expressFee > 0 ? formatINR(expressFee) : totals.deliveryFee === 0 ? "FREE" : formatINR(totals.deliveryFee)}</span>
      </div>
      <div class="fk-cart-price-total-line">
        <span>Total Amount</span>
        <span>${formatINR(grandTotal)}</span>
      </div>
      <div class="fk-cart-savings-callout">
        <i class="fas fa-tag"></i> You will save <strong>${formatINR(totals.totalSavings)}</strong> on this order
      </div>
    </div>
  `;

  // If UPI is selected, update the dynamic QR code for the new exact total
  const selectedPay = document.querySelector('input[name="payment_mode"]:checked');
  if (selectedPay && selectedPay.value.includes("UPI")) {
    refreshCheckoutUpiQr(grandTotal);
  }
}

function handlePaymentModeChange() {
  const selectedPay = document.querySelector('input[name="payment_mode"]:checked');
  const modeVal = selectedPay ? selectedPay.value : "UPI (QR Code)";

  document.querySelectorAll("#checkout-payment-options-list .payment-option-row").forEach(row => {
    const radio = row.querySelector('input[name="payment_mode"]');
    row.classList.toggle("selected", Boolean(radio && radio.checked));
  });

  const upiBlock = document.getElementById("fk-upi-payment-block");
  const qrPanel = document.getElementById("checkout-upi-qr-panel");
  const isUpi = modeVal.includes("UPI");

  if (upiBlock) upiBlock.classList.toggle("selected", isUpi);
  if (qrPanel) {
    qrPanel.style.display = isUpi ? "block" : "none";
  }

  if (isUpi) {
    const { grandTotal } = getCheckoutGrandTotal();
    refreshCheckoutUpiQr(grandTotal);
  }
}

async function refreshCheckoutUpiQr(exactAmount) {
  const loadingEl = document.getElementById("upi-qr-loading-state");
  const readyEl = document.getElementById("upi-qr-ready-state");
  const qrImgEl = document.getElementById("upi-qr-image");
  const noteEl = document.getElementById("upi-qr-scan-note");

  if (!loadingEl || !readyEl || !qrImgEl || !noteEl) return;

  if (upiQrGenerationTimer) clearTimeout(upiQrGenerationTimer);

  // Show "Generating QR..." loading state first
  loadingEl.style.display = "flex";
  readyEl.style.display = "none";

  try {
    const res = await fetch(`/api/upi-qr?amount=${encodeURIComponent(exactAmount)}`);
    const data = await res.json();

    upiQrGenerationTimer = setTimeout(() => {
      if (data && data.qrDataUrl) {
        qrImgEl.src = data.qrDataUrl;
      }
      noteEl.textContent = `Scan with any UPI app to pay ${formatINR(exactAmount)}`;
      loadingEl.style.display = "none";
      readyEl.style.display = "flex";
    }, 520);
  } catch (err) {
    upiQrGenerationTimer = setTimeout(() => {
      noteEl.textContent = `Scan with any UPI app to pay ${formatINR(exactAmount)}`;
      loadingEl.style.display = "none";
      readyEl.style.display = "flex";
    }, 520);
  }
}

function simulateUpiPaymentSuccess() {
  const btn = document.getElementById("simulate-upi-success-btn");
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting Payment...';
  }
  setTimeout(() => {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Paid";
    }
    confirmOrderPlacement("UPI (Verification Pending)");
  }, 550);
}

function confirmOrderPlacement(overridePaymentMode = null) {
  const { totals, grandTotal } = getCheckoutGrandTotal();
  if (totals.cart.length === 0) return;

  const holderName = getAccountHolderName();
  const addrInput = document.querySelector('input[name="selected_addr"]:checked');
  const selectedAddrObj = getSelectedAddressObject();
  const selectedAddress = addrInput
    ? addrInput.value
    : selectedAddrObj
      ? formatAddressDisplayString(selectedAddrObj)
      : holderName;

  const payInput = document.querySelector('input[name="payment_mode"]:checked');
  const paymentMode = overridePaymentMode || (payInput ? payInput.value : "UPI (Verification Pending)");

  const newOrder = {
    id: "OD" + Math.floor(1000000000 + Math.random() * 9000000000),
    date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    status: "Pending",
    paymentMode,
    items: totals.cart,
    total: grandTotal,
    customer: holderName,
    customerEmail: currentCustomer ? currentCustomer.email : "priya.sharma@example.com",
    address: selectedAddress
  };

  // Decrement inventory stock for ordered items
  const products = Store.getProducts();
  totals.cart.forEach(ci => {
    const prod = products.find(p => p.id === ci.id);
    if (prod && prod.stock >= ci.quantity) {
      prod.stock -= ci.quantity;
    }
  });
  Store.saveProducts(products);

  const orders = Store.getOrders();
  orders.unshift(newOrder);
  Store.saveOrders(orders);

  Store.addAlert({
    type: "Order",
    title: `Order #${newOrder.id} — Order Status: Pending`,
    message: `Payment Verification in Progress for ${formatINR(grandTotal)}. We are verifying your payment with the bank. This usually takes 2-5 minutes.`
  });

  // Clear cart
  Store.saveCart([]);
  appliedCouponCode = null;

  const idEl = document.getElementById("confirmed-order-id");
  if (idEl) idEl.textContent = "#" + newOrder.id;

  const paidAmtEl = document.getElementById("confirmed-paid-amount");
  if (paidAmtEl) paidAmtEl.textContent = formatINR(grandTotal);

  const addrLineEl = document.getElementById("confirmed-delivery-address-line");
  if (addrLineEl) {
    addrLineEl.innerHTML = `Delivering to: <strong>${selectedAddress}</strong>`;
  }

  showPage("confirmation-page-view");
  showToast(`Order Status: Pending — Payment Verification in Progress`);
}

// ================= ORDERS, RETURNS, REFUNDS & GST INVOICE =================
function openMyOrdersPage() {
  const orders = Store.getOrders();
  const container = document.getElementById("orders-list-container");

  if (container) {
    if (orders.length === 0) {
      container.innerHTML = `<div style="background:white; padding:40px; text-align:center;">No orders placed yet.</div>`;
    } else {
      container.innerHTML = orders
        .map(order => {
          const isCancelled = order.status.includes("Cancelled");
          const isPending = order.status === "Pending";
          const isReturn = order.status.includes("Return") || order.status.includes("Refund");
          const statusColor = isCancelled
            ? "#d32f2f"
            : isPending || isReturn
              ? "#d97706"
              : "#388e3c";

          return `
        <div class="order-card" style="background: white; border: 1px solid #e0e0e0; border-radius: 2px; padding: 16px; margin-bottom: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; border-bottom: 1px solid #f0f0f0; padding-bottom: 10px; margin-bottom: 12px;">
            <div>
              <span style="font-weight: 800; color: #2874f0; font-size: 14px;">Order #${order.id}</span>
              <span style="font-size: 12px; color: #878787; margin-left: 10px;">Placed on ${order.date} · ${order.paymentMode || "UPI"}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span style="font-size: 12px; font-weight: 700; color: ${statusColor}; background: ${isPending ? "#fffbeb" : "#f8fafc"}; padding: 4px 10px; border-radius: 2px; border: 1px solid ${isPending ? "#fde68a" : "#e2e8f0"};">
                ${isPending ? '<i class="fas fa-clock"></i> Order Status: Pending' : `● ${order.status}`}
              </span>
              <button onclick="openOrderTracking('${order.id}')" style="background: #2874f0; color: white; border: none; padding: 6px 12px; font-size: 11px; font-weight: 700; border-radius: 2px;">Track Order</button>
              <button onclick="openOrderInvoice('${order.id}')" style="background: #f1f5f9; color: #1e293b; border: 1px solid #cbd5e1; padding: 6px 12px; font-size: 11px; font-weight: 700; border-radius: 2px;"><i class="fas fa-file-invoice"></i> Tax Invoice</button>
              ${
                order.status === "Confirmed" || order.status === "Placed" || order.status === "Pending"
                  ? `<button onclick="customerCancelOrder('${order.id}')" style="background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; padding: 6px 12px; font-size: 11px; font-weight: 700; border-radius: 2px;">Cancel Order</button>`
                  : ""
              }
              ${
                order.status === "Delivered"
                  ? `<button onclick="customerRequestReturn('${order.id}')" style="background: #fffbeb; color: #b45309; border: 1px solid #fde68a; padding: 6px 12px; font-size: 11px; font-weight: 700; border-radius: 2px;">Request Return / Refund</button>`
                  : ""
              }
            </div>
          </div>

          ${
            isPending
              ? `<div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 6px; padding: 10px 14px; margin-bottom: 12px; display: flex; align-items: center; gap: 10px; font-size: 12.5px; color: #92400e;">
                  <i class="fas fa-spinner fa-spin" style="color: #d97706; font-size: 15px;"></i>
                  <div>
                    <strong>Payment Verification in Progress</strong> — We are verifying your payment with the bank. This usually takes 2-5 minutes.
                  </div>
                </div>`
              : ""
          }

          <div>
            ${order.items
              .map(
                item => `
              <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 0; flex-wrap: wrap; gap: 10px; border-top: 1px solid #f8fafc;">
                <div style="display: flex; align-items: center; gap: 14px;">
                  <img src="${item.image}" style="width: 58px; height: 58px; object-fit: contain; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 4px;" onerror="handleImageError(this, 'Electronics')">
                  <div>
                    <div style="font-size: 14px; font-weight: 700; color: #0f172a; cursor: pointer;" onclick="openProductDetailPage('${item.id}')">${item.name}</div>
                    <div style="font-size: 12px; font-weight: 700; color: ${isPending ? "#d97706" : "#388e3c"}; margin-top: 2px;">
                      <i class="fas ${isPending ? "fa-clock" : "fa-check-circle"}"></i>
                      ${isPending ? "Order Status: Pending (Payment Verification in Progress)" : order.deliveredDate || `Delivered on ${order.date || "Oct 12"}`}
                    </div>
                    <div style="font-size: 11px; color: #64748b; margin-top: 2px;">Qty: ${item.quantity} · Price: ${formatINR(item.price)}</div>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 12px;">
                  <button type="button" onclick="openQuickReviewModal('${item.id}')" class="fk-order-rate-product-btn">
                    <i class="fas fa-star"></i> Rate Product
                  </button>
                  <div style="font-weight: 800; font-size: 14.5px; color: #0f172a;">${formatINR(item.price * item.quantity)}</div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f0f0f0; padding-top: 10px; margin-top: 8px; font-size: 12px;">
            <span style="color: #64748b;"><i class="fas fa-map-marker-alt"></i> ${order.address}</span>
            <strong style="font-size: 15px; color: #212121;">Order Total: ${formatINR(order.total)}</strong>
          </div>
        </div>
      `;
        })
        .join("");
    }
  }

  showPage("orders-page-view");
}

function customerCancelOrder(orderId) {
  const orders = Store.getOrders();
  const ord = orders.find(o => o.id === orderId);
  if (!ord) return;
  ord.status = "Cancelled (Refund Initiated)";
  Store.saveOrders(orders);
  Store.addAlert({
    type: "Refund",
    title: `Order #${orderId} Cancelled`,
    message: `Instant refund of ${formatINR(ord.total)} has been initiated to your original payment method.`
  });
  openMyOrdersPage();
  showToast(`Order #${orderId} cancelled. Refund initiated!`);
}

function customerRequestReturn(orderId) {
  const orders = Store.getOrders();
  const ord = orders.find(o => o.id === orderId);
  if (!ord) return;
  ord.status = "Return Requested (Pickup Scheduled)";
  Store.saveOrders(orders);
  Store.addAlert({
    type: "Return",
    title: `Return Requested for Order #${orderId}`,
    message: `Ekart pickup scheduled for tomorrow. Refund of ${formatINR(ord.total)} will be processed upon pickup.`
  });
  openMyOrdersPage();
  showToast(`Return & refund requested for Order #${orderId}!`);
}

function openOrderTracking(orderId) {
  const orders = Store.getOrders();
  const order = orders.find(o => o.id === orderId) || orders[0];
  if (!order) return;

  const container = document.getElementById("tracking-order-details");
  if (container) {
    const isPending = order.status === "Pending";
    const isConfirmed = !isPending && !order.status.includes("Cancelled");
    const isShipped = ["Shipped", "Out for Delivery", "Delivered"].includes(order.status);
    const isDelivered = order.status === "Delivered";

    container.innerHTML = `
      <div class="tracking-card" style="background: white; padding: 24px; border-radius: 2px; box-shadow: 0 1px 4px rgba(0,0,0,0.08);">
        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #f0f0f0; padding-bottom: 16px; flex-wrap: wrap; gap: 10px;">
          <div>
            <h3 style="font-size: 16px; font-weight: 700;">Order ID: #${order.id}</h3>
            <p style="font-size: 12px; color: #878787;">Courier Partner: Ekart Priority Logistics · Customer: ${order.customer}</p>
          </div>
          <div style="font-size: 14px; font-weight: 700; color: ${isPending ? "#d97706" : "#388e3c"};">
            Order Status: ${order.status}
          </div>
        </div>

        ${
          isPending
            ? `<div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 14px 16px; margin-top: 16px; display: flex; align-items: center; gap: 12px;">
                <i class="fas fa-clock" style="font-size: 22px; color: #d97706;"></i>
                <div>
                  <div style="font-weight: 800; font-size: 14px; color: #92400e;">Payment Verification in Progress</div>
                  <div style="font-size: 12.5px; color: #b45309; margin-top: 2px;">We are verifying your payment with the bank. This usually takes 2-5 minutes.</div>
                </div>
              </div>`
            : ""
        }

        <div class="tracking-stepper" style="margin: 28px 0;">
          <div class="tracking-step-node completed">
            <div class="step-circle"><i class="fas fa-clock"></i></div>
            <span class="step-label">Payment Verification</span>
          </div>
          <div class="tracking-step-node ${isConfirmed ? "completed" : ""}">
            <div class="step-circle"><i class="fas fa-check"></i></div>
            <span class="step-label">Order Confirmed</span>
          </div>
          <div class="tracking-step-node ${isShipped ? "completed" : ""}">
            <div class="step-circle"><i class="fas fa-truck"></i></div>
            <span class="step-label">Shipped via Ekart</span>
          </div>
          <div class="tracking-step-node ${isDelivered ? "completed" : ""}">
            <div class="step-circle"><i class="fas fa-box-open"></i></div>
            <span class="step-label">Delivered</span>
          </div>
        </div>

        <div style="margin-top: 20px; padding: 16px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 2px;">
          <h4 style="font-size: 13px; font-weight: 700; margin-bottom: 6px;">Delivery Destination</h4>
          <p style="font-size: 12px; color: #475569;">${order.address}</p>
          <p style="font-size: 12px; color: #2874f0; font-weight: 700; margin-top: 6px;">Amount: ${formatINR(order.total)} (${order.paymentMode || "UPI"})</p>
        </div>
      </div>
    `;
  }

  showPage("tracking-page-view");
}

function openLatestOrderInvoice() {
  const orders = Store.getOrders();
  if (orders.length > 0) openOrderInvoice(orders[0].id);
}

function openOrderInvoice(orderId) {
  const orders = Store.getOrders();
  const order = orders.find(o => o.id === orderId);
  if (!order) return;

  const modal = document.getElementById("invoice-modal");
  const body = document.getElementById("invoice-modal-body");
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="border: 1px solid #cbd5e1; padding: 20px; border-radius: 2px;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #2874f0; padding-bottom: 12px; margin-bottom: 16px;">
        <div>
          <h2 style="font-size: 20px; font-weight: 900; color: #2874f0; font-style: italic;">Flipkart Tax Invoice</h2>
          <p style="font-size: 11px; color: #64748b;">Sold By: SuperComNet Retail Pvt. Ltd. · Bengaluru, KA</p>
          <p style="font-size: 11px; color: #64748b;">GSTIN: 29AABCF8078M1Z5</p>
        </div>
        <div style="text-align: right; font-size: 12px;">
          <div><strong>Invoice No:</strong> INV-${order.id}</div>
          <div><strong>Order Date:</strong> ${order.date}</div>
          <div><strong>Payment Mode:</strong> ${order.paymentMode || "Prepaid UPI"}</div>
        </div>
      </div>

      <div style="margin-bottom: 16px; font-size: 12px;">
        <strong>Billed & Shipped To:</strong><br>
        ${order.customer}<br>
        ${order.address}
      </div>

      <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 16px;">
        <thead>
          <tr style="background: #f1f5f9; text-align: left;">
            <th style="padding: 8px; border: 1px solid #cbd5e1;">Item Description</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1;">Qty</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1;">Unit Price</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1;">Line Total</th>
          </tr>
        </thead>
        <tbody>
          ${order.items
            .map(
              i => `
            <tr>
              <td style="padding: 8px; border: 1px solid #cbd5e1;">${i.name}</td>
              <td style="padding: 8px; border: 1px solid #cbd5e1;">${i.quantity}</td>
              <td style="padding: 8px; border: 1px solid #cbd5e1;">${formatINR(i.price)}</td>
              <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 700;">${formatINR(i.price * i.quantity)}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>

      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #cbd5e1; padding-top: 12px;">
        <span style="font-size: 11px; color: #64748b;">Includes 90% Big Billion Price Reduction & GST</span>
        <div style="font-size: 16px; font-weight: 800; color: #212121;">Grand Total: ${formatINR(order.total)}</div>
      </div>
    </div>
    <div style="margin-top: 14px; text-align: right;">
      <button onclick="window.print()" style="background: #2874f0; color: white; border: none; padding: 8px 18px; font-weight: 700; font-size: 12px; border-radius: 2px;"><i class="fas fa-print"></i> Print / Save PDF</button>
    </div>
  `;

  modal.style.display = "flex";
}

// ================= WISHLIST GRID VIEW (With "Move to Cart" Button Under Each Item) =================
function moveWishlistItemToCart(productId) {
  addToCart(productId, 1);
  toggleWishlist(productId);
  openWishlistPage();
}

function openWishlistPage() {
  const wishlist = Store.getWishlist();
  const products = Store.getProducts();
  const wishlistedItems = products.filter(p => wishlist.includes(p.id));

  const container = document.getElementById("wishlist-items-container");
  if (container) {
    if (wishlistedItems.length === 0) {
      container.innerHTML = `
        <div style="background: white; padding: 50px; text-align: center; border-radius: 8px; border: 1px solid #e2e8f0;">
          <i class="far fa-heart" style="font-size: 42px; color: #94a3b8; margin-bottom: 12px;"></i>
          <h3 style="font-size: 18px; font-weight: 800; color: #0f172a;">Your Wishlist is Empty</h3>
          <p style="font-size: 13px; color: #64748b; margin-top: 4px;">Save items you like by tapping the heart icon on any product card.</p>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="fk-wishlist-grid">
          ${wishlistedItems
            .map(p => {
              const refP = p.referenceSellingPrice || p.originalPrice || Math.round(p.price * 2);
              const disc = p.discountPercentage || 90;
              return `
              <div class="fk-wishlist-grid-card">
                <button type="button" class="fk-wishlist-remove-top-btn" onclick="toggleWishlist('${p.id}'); openWishlistPage();" title="Remove from Wishlist">
                  <i class="fas fa-trash-alt"></i>
                </button>
                <div class="fk-wishlist-card-img-wrap" onclick="openProductDetailPage('${p.id}')">
                  <img src="${p.image}" alt="${p.name}" onerror="handleImageError(this, '${p.category}')">
                </div>
                <div class="fk-wishlist-card-body">
                  <h4 class="fk-wishlist-card-title" onclick="openProductDetailPage('${p.id}')">${p.name}</h4>
                  <div style="display: flex; align-items: center; gap: 6px; margin: 4px 0;">
                    <span class="rating-pill">${p.rating || "4.5"} ★</span>
                    <span class="fk-blue-assured-shield"><i class="fas fa-shield-alt"></i> f-Assured</span>
                  </div>
                  <div class="fk-wishlist-price-row">
                    <span class="fk-wishlist-price-now">${formatINR(p.price)}</span>
                    <span class="fk-wishlist-price-mrp">${formatINR(refP)}</span>
                    <span class="fk-wishlist-price-off">${disc}% off</span>
                  </div>
                  <button type="button" class="fk-wishlist-move-to-cart-btn" onclick="moveWishlistItemToCart('${p.id}')">
                    <i class="fas fa-shopping-cart"></i> Move to Cart
                  </button>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      `;
    }
  }

  showPage("wishlist-page-view");
}

// ================= CUSTOMER ACCOUNT PORTAL (PROFILE, PAY LATER, COUPONS, NOTIFICATIONS, ADDRESSES, LISTS, SUPERCOINS, GIFTCARDS) =================
function openAccountPage(tab = "profile") {
  const name = getAccountHolderName();
  const initials = getAccountHolderInitials(name);

  const nameEl = document.getElementById("account-sidebar-name");
  const initEl = document.getElementById("account-avatar-initials");
  const contactSubEl = document.getElementById("account-header-contact-sub");
  const coinsCountEl = document.getElementById("account-header-coins-count");

  if (nameEl) nameEl.textContent = name;
  if (initEl) initEl.textContent = initials;
  if (contactSubEl) {
    const mobile = (currentCustomer && currentCustomer.mobile) || "9876543210";
    const rawEmail = (currentCustomer && currentCustomer.email) || "";
    const email =
      rawEmail && !rawEmail.includes("@flipkartplus.in") && !rawEmail.toLowerCase().startsWith("js@")
        ? rawEmail
        : "priya.sharma@gmail.com";
    contactSubEl.textContent = `+91 ${mobile} · ${email}`;
  }
  if (coinsCountEl) {
    coinsCountEl.textContent = Store.getSuperCoins();
  }

  switchAccountTab(tab);
  showPage("account-page-view");
}

function applyAccountCoupon(code) {
  appliedCouponCode = code;
  showToast(`Coupon ${code} applied! Opening your Cart...`);
  openCartPage();
}

function switchAccountTab(tab) {
  document.querySelectorAll(".account-tab-btn").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-tab") === tab);
  });

  const content = document.getElementById("account-tab-content");
  if (!content) return;

  const holderName = getAccountHolderName();
  const rawEmail = (currentCustomer && currentCustomer.email) || "";
  const cleanEmail =
    rawEmail && !rawEmail.includes("@flipkartplus.in") && !rawEmail.toLowerCase().startsWith("js@")
      ? rawEmail
      : "priya.sharma@gmail.com";
  const user = {
    name: holderName,
    email: cleanEmail,
    mobile: (currentCustomer && currentCustomer.mobile) || "9876543210",
    addresses: getSavedAddressesList()
  };

  if (tab === "profile") {
    content.innerHTML = `
      <div class="fk-personal-info-clean-wrap">
        <h3 class="fk-personal-info-heading">Personal Information</h3>
        <form onsubmit="handleSaveProfile(event)" class="fk-personal-info-form">
          <div class="fk-personal-field-group">
            <label for="prof-name" class="fk-personal-field-label">Full Name</label>
            <input type="text" id="prof-name" required value="${user.name}" placeholder="Enter your full name" class="fk-personal-clean-input">
          </div>
          <div class="fk-personal-field-group">
            <label for="prof-email" class="fk-personal-field-label">Email Address</label>
            <input type="email" id="prof-email" required value="${user.email}" placeholder="Enter your email address" class="fk-personal-clean-input">
          </div>
          <div class="fk-personal-field-group">
            <label for="prof-mobile" class="fk-personal-field-label">Mobile Number</label>
            <input type="tel" id="prof-mobile" required pattern="[6-9][0-9]{9}" maxlength="10" value="${user.mobile}" placeholder="10-digit mobile number" class="fk-personal-clean-input">
          </div>
          <div class="fk-personal-save-row">
            <button type="submit" class="fk-personal-save-blue-btn">Save Profile Changes</button>
          </div>
        </form>
      </div>
    `;
  } else if (tab === "plus") {
    const coins = Store.getSuperCoins();
    content.innerHTML = `
      <div class="fk-personal-info-clean-wrap">
        <div style="background: linear-gradient(135deg, #1e3a8a 0%, #2874f0 100%); color: #ffffff; padding: 20px; border-radius: 8px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div>
            <span style="background: #ffe500; color: #0f172a; font-size: 10.5px; font-weight: 800; padding: 3px 8px; border-radius: 4px;"><i class="fas fa-star"></i> ACTIVE PLUS MEMBER</span>
            <h3 style="font-size: 20px; font-weight: 800; margin: 8px 0 4px;">Flipkart Plus Benefits</h3>
            <p style="font-size: 12.5px; color: #dbeafe; margin: 0;">Free delivery, early sale access &amp; 2X SuperCoins on every order</p>
          </div>
          <div style="background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.25); padding: 10px 14px; border-radius: 6px; text-align: center;">
            <div style="font-size: 11px; color: #dbeafe;">SuperCoins Balance</div>
            <div style="font-size: 20px; font-weight: 900; color: #ffe500;">${coins}</div>
          </div>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px;">
          <div style="border: 1px solid #e5e7eb; border-radius: 6px; padding: 14px; background: #f8fafc;">
            <div style="font-weight: 700; font-size: 13.5px; color: #1e293b;"><i class="fas fa-truck" style="color: #2874f0; margin-right: 6px;"></i> Free Fast Delivery</div>
            <p style="font-size: 12px; color: #64748b; margin: 4px 0 0;">Zero delivery charges on all Flipkart Assured items.</p>
          </div>
          <div style="border: 1px solid #e5e7eb; border-radius: 6px; padding: 14px; background: #f8fafc;">
            <div style="font-weight: 700; font-size: 13.5px; color: #1e293b;"><i class="fas fa-bolt" style="color: #eab308; margin-right: 6px;"></i> Early Access to Sales</div>
            <p style="font-size: 12px; color: #64748b; margin: 4px 0 0;">Shop Big Billion Days &amp; Diwali Deals 24 hours before everyone else.</p>
          </div>
        </div>
      </div>
    `;
  } else if (tab === "paylater") {
    content.innerHTML = `
      <div style="background: linear-gradient(135deg, #1e40af 0%, #2874f0 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
        <div>
          <span style="background: #ffe500; color: #0f172a; font-size: 10px; font-weight: 800; padding: 3px 8px; border-radius: 3px; text-transform: uppercase;">Flipkart Pay Later · Active</span>
          <h3 style="font-size: 24px; font-weight: 900; margin-top: 8px;">₹70,000 Approved Credit Limit</h3>
          <p style="font-size: 12px; color: #dbeafe; margin-top: 4px;">Account Holder: <strong>${holderName}</strong> · 0% Interest for 30 Days · 1-Click Instant Checkout</p>
        </div>
        <div style="background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.25); padding: 10px 16px; border-radius: 6px; text-align: right;">
          <div style="font-size: 11px; color: #dbeafe;">Current Unbilled Due</div>
          <div style="font-size: 20px; font-weight: 800;">₹0</div>
          <div style="font-size: 10px; color: #86efac;">Next bill date: 5th of next month</div>
        </div>
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px;">
        <div style="border: 1px solid #e2e8f0; border-radius: 6px; padding: 14px; background: #f8fafc;">
          <div style="font-weight: 800; font-size: 13px; color: #0f172a;"><i class="fas fa-bolt" style="color: #2874f0;"></i> 1-Click Checkout</div>
          <p style="font-size: 12px; color: #475569; margin-top: 4px;">Shop any product under ₹2,000 without entering OTP or card details.</p>
        </div>
        <div style="border: 1px solid #e2e8f0; border-radius: 6px; padding: 14px; background: #f8fafc;">
          <div style="font-weight: 800; font-size: 13px; color: #0f172a;"><i class="fas fa-calendar-check" style="color: #16a34a;"></i> No Cost EMI Options</div>
          <p style="font-size: 12px; color: #475569; margin-top: 4px;">Convert Pay Later bills into 3, 6, or 9-month flexible EMI plans anytime.</p>
        </div>
      </div>
    `;
  } else if (tab === "coupons") {
    const coupons = Store.getCoupons();
    content.innerHTML = `
      <h3 style="font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 6px;">My Rewards & Active Coupons</h3>
      <p style="font-size: 12px; color: #64748b; margin-bottom: 16px;">Exclusive extra savings unlocked for <strong>${holderName}</strong></p>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${coupons
          .map(
            c => `
          <div style="border: 1px dashed #2874f0; background: #f8fafc; padding: 14px 16px; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="background: #2874f0; color: white; font-family: monospace; font-weight: 800; font-size: 13px; padding: 3px 10px; border-radius: 3px;">${c.code}</span>
                <strong style="font-size: 14px; color: #16a34a;">Extra ${c.discountPercent}% OFF</strong>
              </div>
              <p style="font-size: 12px; color: #475569; margin-top: 6px;">${c.description || "Applicable on all Flipkart Assured orders under ₹2,000"}</p>
            </div>
            <button type="button" onclick="applyAccountCoupon('${c.code}')" style="background: #fb641b; color: white; border: none; padding: 8px 16px; font-size: 12px; font-weight: 700; border-radius: 4px; cursor: pointer;">Apply to Cart</button>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  } else if (tab === "addresses") {
    const addrs = getSavedAddressesList();
    content.innerHTML = `
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">Manage Saved Addresses</h3>
      <form onsubmit="handleAddAddress(event)" style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; border-radius: 4px; margin-bottom: 20px;">
        <h4 style="font-size: 13px; font-weight: 700; color: #2874f0; margin-bottom: 12px;">+ ADD A NEW DELIVERY ADDRESS</h4>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;">
          <input type="text" id="addr-name" required placeholder="Recipient Name" value="" class="auth-input">
          <input type="tel" id="addr-mobile" required pattern="[6-9][0-9]{9}" placeholder="10-digit Mobile" value="" class="auth-input">
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;">
          <input type="text" id="addr-line" required placeholder="Flat / House No., Building, Street" class="auth-input">
          <input type="text" id="addr-locality" required placeholder="Locality / Area" class="auth-input">
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 12px;">
          <input type="text" id="addr-city" required placeholder="City / District" value="" class="auth-input">
          <input type="text" id="addr-state" required placeholder="State" value="" class="auth-input">
          <select id="addr-type" class="auth-input">
            <option value="HOME">HOME</option>
            <option value="WORK">WORK</option>
          </select>
        </div>
        <button type="submit" style="background: #2874f0; color: white; border: none; padding: 8px 18px; font-weight: 700; font-size: 12px; border-radius: 2px;">Save Address</button>
      </form>

      <div>
        ${
          addrs.length === 0
            ? `<div style="padding: 18px; text-align: center; color: #64748b; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 6px; font-size: 13px;">No saved addresses found. Add a new address above.</div>`
            : addrs
                .map(
                  (a, idx) => `
          <div style="border: 1px solid #e0e0e0; padding: 14px; border-radius: 4px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <span style="background: #f1f5f9; padding: 2px 6px; font-size: 10px; font-weight: 700; border-radius: 2px;">${a.type || "HOME"}</span>
              <div style="font-weight: 700; font-size: 14px; margin-top: 6px;">${a.name} &nbsp; <span style="font-weight: 500; color: #555;">${a.mobile}</span></div>
              <p style="font-size: 13px; color: #475569; margin-top: 4px;">${a.addressLine || ""}, ${a.locality || ""}, ${a.city || ""}, ${a.state || ""}</p>
            </div>
            <button onclick="deleteSavedAddress(${idx})" style="background: none; border: none; color: #d32f2f; font-size: 12px; font-weight: 700; cursor: pointer;">Delete</button>
          </div>
        `
                )
                .join("")
        }
      </div>
    `;
  } else if (tab === "lists") {
    const lists = Store.getSavedLists();
    const products = Store.getProducts();
    content.innerHTML = `
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 12px;">Saved Shopping Lists</h3>
      <form onsubmit="handleCreateSavedList(event)" style="display: flex; gap: 10px; margin-bottom: 18px;">
        <input type="text" id="new-list-name" required placeholder="Create new shopping list (e.g. Office Setup, Wedding Gifts)" class="auth-input" style="max-width: 360px;">
        <button type="submit" style="background: #2874f0; color: white; border: none; padding: 8px 16px; font-weight: 700; font-size: 12px; border-radius: 2px;">+ Create List</button>
      </form>
      <div style="display: flex; flex-direction: column; gap: 14px;">
        ${lists
          .map(l => {
            const listProds = (l.productIds || []).map(pid => products.find(p => p.id === pid)).filter(Boolean);
            return `
            <div style="border: 1px solid #e2e8f0; border-radius: 2px; padding: 14px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <div>
                  <strong style="font-size: 15px; color: #212121;">${l.name}</strong>
                  <span style="font-size: 11px; color: #878787; margin-left: 8px;">${listProds.length} items · Created ${l.created}</span>
                </div>
                <button onclick="addAllListToCart('${l.id}')" style="background: #ff9f00; color: white; border: none; padding: 6px 12px; font-size: 11px; font-weight: 700; border-radius: 2px;">Add All to Cart</button>
              </div>
              <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                ${
                  listProds.length > 0
                    ? listProds
                        .map(
                          p => `
                  <div style="display: flex; align-items: center; gap: 8px; background: #f8fafc; border: 1px solid #e2e8f0; padding: 6px 10px; border-radius: 2px; cursor: pointer;" onclick="openProductDetailPage('${p.id}')">
                    <img src="${p.image}" style="width: 32px; height: 32px; object-fit: contain;" onerror="handleImageError(this, '${p.category}')">
                    <div>
                      <div style="font-size: 11px; font-weight: 600;">${p.name.slice(0, 24)}...</div>
                      <div style="font-size: 11px; font-weight: 700; color: #388e3c;">${formatINR(p.price)}</div>
                    </div>
                  </div>
                `
                        )
                        .join("")
                    : `<span style="font-size: 12px; color: #878787;">No items added yet. Click "+ Save to Shopping List" on any product page.</span>`
                }
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `;
  } else if (tab === "supercoins") {
    const coins = Store.getSuperCoins();
    content.innerHTML = `
      <div style="background: linear-gradient(135deg, #1e3a8a, #0f172a); color: white; padding: 20px; border-radius: 4px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
        <div>
          <span style="background: #ffe500; color: #0f172a; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 2px;">PLUS LOYALTY</span>
          <h3 style="font-size: 22px; font-weight: 800; margin-top: 6px;"><i class="fas fa-coins" style="color: #ffe500;"></i> ${coins} SuperCoins Available</h3>
          <p style="font-size: 12px; color: #cbd5e1; margin-top: 4px;">Earn 4 SuperCoins per ₹100 spent · Redeem for instant shopping vouchers & OTT subscriptions</p>
        </div>
        <button onclick="claimReferralReward()" style="background: #ffe500; color: #0f172a; border: none; padding: 10px 18px; font-weight: 800; font-size: 12px; border-radius: 2px; cursor: pointer;">Refer a Friend (+100 Coins)</button>
      </div>
      <h4 style="font-size: 15px; font-weight: 700; margin-bottom: 12px;">Redeem SuperCoins Rewards</h4>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px;">
        <div style="border: 1px solid #e2e8f0; padding: 14px; border-radius: 2px;">
          <div style="font-weight: 700; font-size: 14px;">Extra 20% Coupon (SUPER90)</div>
          <p style="font-size: 12px; color: #64748b; margin: 4px 0 10px;">Unlock extra 20% cart savings on any category</p>
          <button onclick="redeemSuperCoinsReward(100, 'SUPER90')" style="background: #2874f0; color: white; border: none; padding: 6px 14px; font-size: 11px; font-weight: 700; border-radius: 2px;">Redeem for 100 Coins</button>
        </div>
        <div style="border: 1px solid #e2e8f0; padding: 14px; border-radius: 2px;">
          <div style="font-weight: 700; font-size: 14px;">₹250 Flipkart Gift Voucher</div>
          <p style="font-size: 12px; color: #64748b; margin: 4px 0 10px;">Instant gift card credit added to your account</p>
          <button onclick="redeemSuperCoinsReward(200, 'GIFT250')" style="background: #2874f0; color: white; border: none; padding: 6px 14px; font-size: 11px; font-weight: 700; border-radius: 2px;">Redeem for 200 Coins</button>
        </div>
      </div>
    `;
  } else if (tab === "giftcards") {
    const cards = Store.getGiftCards();
    const totalBal = cards.reduce((acc, c) => acc + Number(c.balance || 0), 0);
    content.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
        <h3 style="font-size: 18px; font-weight: 700;">Flipkart Gift Cards & Vouchers</h3>
        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; color: #15803d; padding: 6px 14px; font-weight: 800; font-size: 14px; border-radius: 2px;">Total Gift Balance: ${formatINR(totalBal)}</div>
      </div>
      <form onsubmit="handleAddGiftCard(event)" style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 14px; border-radius: 2px; margin-bottom: 18px; display: flex; gap: 10px; flex-wrap: wrap;">
        <input type="text" id="gift-card-code-input" required placeholder="Enter 10-digit Gift Card Code (e.g. FKFEST2000)" class="auth-input" style="flex: 1; min-width: 200px;">
        <button type="submit" style="background: #2874f0; color: white; border: none; padding: 8px 18px; font-weight: 700; font-size: 12px; border-radius: 2px;">+ Add Gift Card</button>
      </form>
      <div>
        ${cards
          .map(
            c => `
          <div style="border: 1px solid #e2e8f0; padding: 12px 14px; border-radius: 2px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <strong style="color: #2874f0; font-family: monospace; font-size: 14px;">${c.code}</strong>
              <div style="font-size: 11px; color: #64748b;">Valid till ${c.expiry}</div>
            </div>
            <div style="font-size: 16px; font-weight: 800; color: #15803d;">${formatINR(c.balance)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  } else if (tab === "notifications") {
    const alerts = Store.getAlerts();
    content.innerHTML = `
      <h3 style="font-size: 18px; font-weight: 700; margin-bottom: 16px;">Notifications, Price-Drop & Stock Alerts</h3>
      <div>
        ${alerts
          .map(
            a => `
          <div style="border-left: 3px solid #2874f0; background: #f8fafc; padding: 12px 14px; margin-bottom: 10px; border-radius: 0 2px 2px 0;">
            <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: #1e293b;">
              <span>${a.title}</span>
              <span style="font-size: 11px; color: #64748b;">${a.date}</span>
            </div>
            <p style="font-size: 12px; color: #475569; margin-top: 4px;">${a.message}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }
}

function handleCreateSavedList(e) {
  e.preventDefault();
  const input = document.getElementById("new-list-name");
  if (!input || !input.value.trim()) return;
  const lists = Store.getSavedLists();
  lists.unshift({
    id: "list-" + Date.now(),
    name: input.value.trim(),
    created: "Just now",
    productIds: ["prod-iph16pm"]
  });
  Store.saveSavedLists(lists);
  switchAccountTab("lists");
  showToast("New shopping list created!");
}

function addAllListToCart(listId) {
  const lists = Store.getSavedLists();
  const found = lists.find(l => l.id === listId);
  if (!found || !found.productIds) return;
  found.productIds.forEach(pid => addToCart(pid, 1));
  openCartPage();
}

function claimReferralReward() {
  Store.addSuperCoins(100);
  switchAccountTab("supercoins");
  showToast("Referral link shared! +100 SuperCoins credited to your balance.");
}

function redeemSuperCoinsReward(cost, rewardCode) {
  const current = Store.getSuperCoins();
  if (current < cost) {
    showToast("Not enough SuperCoins! Place an order or refer a friend to earn more.");
    return;
  }
  Store.addSuperCoins(-cost);
  if (rewardCode === "SUPER90") {
    appliedCouponCode = "SUPER90";
    showToast("Redeemed! Coupon SUPER90 (20% off) auto-applied to your cart.");
  } else {
    const cards = Store.getGiftCards();
    cards.unshift({ code: "FKCOIN250", balance: 250, expiry: "31 Dec 2027" });
    Store.saveGiftCards(cards);
    showToast("Redeemed! ₹250 Gift Card added to your account.");
  }
  switchAccountTab("supercoins");
}

function handleAddGiftCard(e) {
  e.preventDefault();
  const input = document.getElementById("gift-card-code-input");
  if (!input || !input.value.trim()) return;
  const code = input.value.trim().toUpperCase();
  const cards = Store.getGiftCards();
  cards.unshift({ code, balance: 500, expiry: "31 Dec 2027" });
  Store.saveGiftCards(cards);
  switchAccountTab("giftcards");
  showToast(`Gift Card ${code} (₹500) added to your account!`);
}

// ================= 24x7 CUSTOMER SUPPORT CHAT WIDGET =================
function toggleSupportChat() {
  const widget = document.getElementById("support-chat-widget");
  if (!widget) return;
  widget.style.display = widget.style.display === "none" || !widget.style.display ? "flex" : "none";
}

function appendSupportMessage(text, isUser = false) {
  const box = document.getElementById("support-chat-messages");
  if (!box) return;
  const msg = document.createElement("div");
  msg.className = `support-msg ${isUser ? "user" : "bot"}`;
  msg.textContent = text;
  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
}

function sendQuickSupportQuery(topic) {
  appendSupportMessage(topic, true);
  setTimeout(() => {
    if (topic.toLowerCase().includes("track")) {
      const orders = Store.getOrders();
      const latest = orders[0];
      appendSupportMessage(
        latest
          ? `Your latest order #${latest.id} (${formatINR(latest.total)}) is currently "${latest.status}" via Ekart Priority Logistics.`
          : "You have no active orders yet. Place an order to track real-time Ekart shipment status!"
      );
    } else if (topic.toLowerCase().includes("return") || topic.toLowerCase().includes("refund")) {
      appendSupportMessage(
        "All Flipkart Assured items include a 7-day doorstep replacement and instant refund guarantee. Visit 'My Orders' and click 'Request Return / Refund'."
      );
    } else {
      appendSupportMessage(
        "Active Coupons: Use FKFIRST (10% off), BIGSAVE (15% off), or SUPER90 (20% off) in your cart on top of the 90% Big Billion price reduction!"
      );
    }
  }, 350);
}

function handleSupportChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("support-chat-input");
  if (!input || !input.value.trim()) return;
  const q = input.value.trim();
  input.value = "";
  sendQuickSupportQuery(q);
}

async function handleSaveProfile(e) {
  e.preventDefault();
  const name = document.getElementById("prof-name").value.trim();
  const emailInput = document.getElementById("prof-email");
  const email = emailInput && emailInput.value.trim() ? emailInput.value.trim() : "priya.sharma@example.com";
  const mobile = document.getElementById("prof-mobile").value.trim();
  if (!currentCustomer) {
    currentCustomer = {
      id: "cust-local",
      name,
      email,
      mobile,
      addresses: []
    };
  } else {
    currentCustomer.name = name;
    currentCustomer.email = email;
    currentCustomer.mobile = mobile;
  }
  setAccountHolderName(name);
  localStorage.setItem("fk_current_user", JSON.stringify(currentCustomer));
  if (customerToken) {
    fetch("/api/auth/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${customerToken}` },
      body: JSON.stringify({ name, mobile, addresses: currentCustomer.addresses })
    }).catch(() => {});
  }
  updateHeaderAuthUI();
  renderCartPage();
  openAccountPage("profile");
  showToast(`Profile updated! Account Holder Name set to ${name}`);
}

function handleAddAddress(e) {
  e.preventDefault();
  const pinEl = document.getElementById("addr-pincode");
  const newAddr = {
    id: "addr-" + Date.now(),
    name: document.getElementById("addr-name").value.trim(),
    mobile: document.getElementById("addr-mobile").value.trim(),
    pincode: pinEl ? pinEl.value.trim() : "",
    locality: document.getElementById("addr-locality").value.trim(),
    addressLine: document.getElementById("addr-line").value.trim(),
    city: document.getElementById("addr-city").value.trim(),
    state: document.getElementById("addr-state").value.trim(),
    type: document.getElementById("addr-type").value
  };

  const list = getSavedAddressesList();
  list.unshift(newAddr);
  saveAddressesList(list);
  setSelectedAddressId(newAddr.id);
  switchAccountTab("addresses");
  showToast("New delivery address saved!");
}

function deleteSavedAddress(idx) {
  const list = getSavedAddressesList();
  if (!list[idx]) return;
  const removedId = list[idx].id;
  list.splice(idx, 1);
  saveAddressesList(list);
  if (list.length === 0) {
    setSelectedAddressId("");
  } else if (getSelectedAddressId() === removedId) {
    setSelectedAddressId(list[0].id);
  }
  switchAccountTab("addresses");
  showToast("Address removed.");
}

// ================= PROTECTED ADMIN DASHBOARD CONTROLLER =================
function openAdminDashboard() {
  if (!adminSessionToken) {
    openDiscreetAdminAuth();
    return;
  }
  renderAdminOverview();
  showPage("admin-dashboard-view");
}

function switchAdminTab(tabName) {
  document.querySelectorAll(".admin-nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-admintab") === tabName);
  });
  document.querySelectorAll(".admin-tab-panel").forEach(panel => {
    panel.style.display = "none";
  });
  const activePanel = document.getElementById(`admin-tab-${tabName}`);
  if (activePanel) activePanel.style.display = "block";
  renderAdminOverview();
}

function renderAdminOverview() {
  const products = Store.getProducts();
  const orders = Store.getOrders();
  const totalRev = roundMoney(orders.reduce((acc, o) => acc + Number(o.total || 0), 0));

  const revEl = document.getElementById("admin-kpi-revenue");
  if (revEl) revEl.textContent = formatINR(totalRev);

  const ordEl = document.getElementById("admin-kpi-orders");
  if (ordEl) ordEl.textContent = orders.length;

  const prodEl = document.getElementById("admin-kpi-products");
  if (prodEl) prodEl.textContent = products.length;

  const lowStock = products.filter(p => (p.stock || 0) < 25).length;
  const stockEl = document.getElementById("admin-kpi-lowstock");
  if (stockEl) stockEl.textContent = lowStock;

  const migStatus = document.getElementById("admin-migration-status-text");
  if (migStatus) {
    migStatus.textContent = Store.is90Migrated()
      ? "Current Pricing Mode: 90% Big Billion Price Reduction Active (Selling Price = 10% of Reference Selling Price)"
      : "Current Pricing Mode: Standard Reference Selling Prices Active (100% Reference Price)";
  }

  // Category inventory breakdown badges
  const breakdownEl = document.getElementById("admin-category-breakdown");
  if (breakdownEl) {
    const counts = {};
    products.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    breakdownEl.innerHTML = Object.entries(counts)
      .map(
        ([cat, cnt]) => `
      <div style="background: #1e293b; border: 1px solid #334155; padding: 8px 12px; border-radius: 4px; display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 12px; font-weight: 600; color: #e2e8f0;">${cat}</span>
        <span style="background: #2874f0; color: white; font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 10px;">${cnt}</span>
      </div>
    `
      )
      .join("");
  }

  renderAdminProductsTable();
  renderAdminCampaignsTab();
  renderAdminOrdersTable();
  renderAdminCustomersTable();
  renderAdminStoreSettingsTab();
}

// Reversible 90% Price Reduction Migration Toggle
function toggle90PriceMigration() {
  const currentlyMigrated = Store.is90Migrated();
  const products = Store.getProducts();

  if (currentlyMigrated) {
    products.forEach(p => {
      const ref = p.referenceSellingPrice || roundMoney(p.price * 10);
      p.referenceSellingPrice = ref;
      p.price = ref;
      p.discountPercentage =
        p.originalPrice > ref ? Math.round(((p.originalPrice - ref) / p.originalPrice) * 100) : 10;
      p.promoReductionApplied = false;
    });
    Store.set90Migrated(false);
    showToast("Reverted catalogue to 100% Reference Selling Prices.");
  } else {
    products.forEach(p => {
      const ref = p.referenceSellingPrice || p.price;
      p.referenceSellingPrice = ref;
      p.price = roundMoney(ref * 0.1);
      p.discountPercentage = 90;
      p.promoReductionApplied = true;
    });
    Store.set90Migrated(true);
    showToast("Applied 90% Big Billion Price Reduction across all 1,000+ products!");
  }

  Store.saveProducts(products);
  renderAdminOverview();
  renderHomepageSections();
}

function renderAdminProductsTable() {
  const products = Store.getProducts();
  const tbody = document.getElementById("admin-products-tbody");
  if (!tbody) return;

  const filterCatEl = document.getElementById("admin-table-filter-cat");
  const searchInputEl = document.getElementById("admin-table-search-input");

  const filterCat = filterCatEl ? filterCatEl.value : "all";
  const searchQ = searchInputEl ? searchInputEl.value.trim().toLowerCase() : "";

  let filtered = products;
  if (filterCat && filterCat !== "all") {
    filtered = filtered.filter(p => p.category.toLowerCase() === filterCat.toLowerCase());
  }
  if (searchQ) {
    filtered = filtered.filter(
      p =>
        p.name.toLowerCase().includes(searchQ) ||
        p.id.toLowerCase().includes(searchQ) ||
        (p.brand && p.brand.toLowerCase().includes(searchQ))
    );
  }

  tbody.innerHTML = filtered
    .slice(0, 120)
    .map(
      p => `
    <tr>
      <td>
        <div style="display: flex; align-items: center; gap: 8px;">
          <img src="${p.image}" style="width: 32px; height: 32px; object-fit: contain; background: white; padding: 2px; border-radius: 2px;" onerror="handleImageError(this, '${p.category}')">
          <div>
            <div style="font-weight: 600; color: #f1f5f9;">${p.name.slice(0, 38)}${p.name.length > 38 ? "..." : ""}</div>
            <div style="font-size: 11px; color: #64748b;">${p.brand || "Flipkart"} · ID: ${p.id}</div>
          </div>
        </div>
      </td>
      <td><span style="background: #1e293b; color: #93c5fd; padding: 2px 8px; border-radius: 4px; font-size: 11px;">${p.category}</span></td>
      <td style="font-weight: 700; color: #38bdf8;">${formatINR(p.price)}</td>
      <td style="color: #cbd5e1;">${formatINR(p.referenceSellingPrice || p.originalPrice)}</td>
      <td style="color: #94a3b8; text-decoration: line-through;">${formatINR(p.originalPrice)}</td>
      <td>
        <span style="font-weight: 600; color: ${(p.stock || 50) < 25 ? "#f87171" : "#f8fafc"};">${p.stock || 50}</span>
        <button onclick="editStockAdmin('${p.id}')" title="Adjust Inventory" style="background: none; border: none; color: #94a3b8; margin-left: 6px; cursor: pointer;"><i class="fas fa-pencil-alt" style="font-size: 10px;"></i></button>
      </td>
      <td>
        <div style="display: flex; gap: 6px;">
          <button class="admin-btn primary" style="padding: 4px 10px; font-size: 11px;" onclick="openAdminProductModal('${p.id}')">Edit</button>
          <button class="admin-btn danger" style="padding: 4px 8px; font-size: 11px;" onclick="deleteProductAdmin('${p.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `
    )
    .join("");
}

function openAdminProductModal(productId = null) {
  const modal = document.getElementById("admin-product-modal");
  const titleEl = document.getElementById("admin-product-modal-title");
  if (!modal) return;

  if (productId) {
    const p = Store.getProducts().find(item => item.id === productId);
    if (!p) return;
    if (titleEl) titleEl.textContent = `Edit Product: ${p.name.slice(0, 32)}...`;
    document.getElementById("admin-prod-id").value = p.id;
    document.getElementById("admin-prod-name").value = p.name;
    document.getElementById("admin-prod-category").value = p.category;
    document.getElementById("admin-prod-brand").value = p.brand || "Flipkart";
    document.getElementById("admin-prod-stock").value = p.stock || 40;
    document.getElementById("admin-prod-price").value = p.price;
    document.getElementById("admin-prod-refprice").value = p.referenceSellingPrice || roundMoney(p.price * 12.5);
    document.getElementById("admin-prod-mrp").value = p.originalPrice || roundMoney(p.price * 15);
    document.getElementById("admin-prod-image").value = p.image;
    document.getElementById("admin-prod-desc").value = p.description || "";
  } else {
    if (titleEl) titleEl.textContent = "Add New Marketplace Product (Auto 92% Price Slash)";
    document.getElementById("admin-prod-id").value = "";
    document.getElementById("admin-prod-name").value = "";
    document.getElementById("admin-prod-category").value = "Mobiles";
    document.getElementById("admin-prod-brand").value = "Apple";
    document.getElementById("admin-prod-stock").value = 50;
    document.getElementById("admin-prod-price").value = 3999.92;
    document.getElementById("admin-prod-refprice").value = 49999;
    document.getElementById("admin-prod-mrp").value = 59999;
    document.getElementById("admin-prod-image").value =
      "https://ts1.mm.bing.net/th?id=OIP.y8lvSXi41shdceIkuIgb8AHaHa&pid=15.1";
    document.getElementById("admin-prod-desc").value = "256 GB Storage | 92% Off New Launch | Flipkart Assured";
  }

  modal.style.display = "flex";
}

function handleSaveProductAdmin(e) {
  e.preventDefault();
  const id = document.getElementById("admin-prod-id").value;
  const name = document.getElementById("admin-prod-name").value.trim();
  const category = document.getElementById("admin-prod-category").value;
  const brand = document.getElementById("admin-prod-brand").value.trim();
  const stock = Math.max(0, parseInt(document.getElementById("admin-prod-stock").value, 10) || 0);
  let price = roundMoney(document.getElementById("admin-prod-price").value);
  const refPrice = roundMoney(document.getElementById("admin-prod-refprice").value);
  const mrp = roundMoney(document.getElementById("admin-prod-mrp").value);
  const image = document.getElementById("admin-prod-image").value.trim();
  const description = document.getElementById("admin-prod-desc").value.trim();

  if (!id && refPrice > 0) {
    // Newly added products automatically have prices slashed by 92%
    price = roundMoney(refPrice * 0.08);
  }

  if (price <= 0) {
    showToast("Price must be greater than 0.");
    return;
  }

  const discountPercentage = !id
    ? 92
    : refPrice > price
      ? Math.round(((refPrice - price) / refPrice) * 100)
      : 92;

  const products = Store.getProducts();
  if (id) {
    const existing = products.find(p => p.id === id);
    if (existing) {
      existing.name = name;
      existing.category = category;
      existing.brand = brand;
      existing.stock = stock;
      existing.price = price;
      existing.referenceSellingPrice = refPrice;
      existing.originalPrice = mrp;
      existing.discountPercentage = discountPercentage;
      existing.image = image;
      existing.description = description;
    }
    showToast("Product updated and persisted!");
  } else {
    products.unshift({
      id: "prod-" + Date.now(),
      name,
      brand,
      category,
      price,
      referenceSellingPrice: refPrice,
      originalPrice: mrp,
      discountPercentage: 92,
      isNewLaunch: true,
      rating: 4.8,
      ratingCount: 240,
      image: image || CATEGORY_FALLBACK_IMAGES[category],
      description,
      badge: "New Launch · 92% Off",
      section: "offers",
      stock,
      isAssured: true,
      specs: { Brand: brand, Category: category, Warranty: "1 Year Official Warranty" }
    });
    showToast("New product added with 92% price slash!");
  }

  Store.saveProducts(products);
  document.getElementById("admin-product-modal").style.display = "none";
  renderAdminOverview();
  renderHomepageSections();
}

function editProductAdmin(productId) {
  openAdminProductModal(productId);
}

function editStockAdmin(productId) {
  const products = Store.getProducts();
  const p = products.find(prod => prod.id === productId);
  if (!p) return;

  const currentStock = p.stock || 50;
  const updated = currentStock + 10;
  p.stock = updated;
  Store.saveProducts(products);
  renderAdminOverview();
  showToast(`Added +10 inventory units to "${p.name.slice(0, 24)}..." (Now: ${updated})`);
}

function deleteProductAdmin(productId) {
  let deletedIds = [];
  try {
    deletedIds = JSON.parse(localStorage.getItem("fk_deleted_product_ids") || "[]");
  } catch (e) {}
  if (!deletedIds.includes(productId)) {
    deletedIds.push(productId);
    localStorage.setItem("fk_deleted_product_ids", JSON.stringify(deletedIds));
  }

  let products = Store.getProducts();
  products = products.filter(p => p.id !== productId);
  Store.saveProducts(products);
  renderAdminOverview();
  renderHomepageSections();
  showToast("Product removed from catalogue.");
}

function resetCatalogAdmin() {
  Store.resetToDefault();
  renderAdminOverview();
  renderHomepageSections();
  showToast("Catalogue restored to 1,000+ products with 92% New Launch & 90% Big Billion pricing!");
}

// ================= ADMIN BANNERS & POSTERS MEDIA UPLOAD STUDIO =================
let pendingQuickReplaceTarget = null; // { type: 'hero' | 'celeb' | 'slot', id: string }

function readAndCompressBannerFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Please select a valid image file (PNG, JPG, WebP)."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file from device."));
    reader.onload = e => {
      const rawDataUrl = e.target.result;
      const img = new Image();
      img.onerror = () => resolve(rawDataUrl);
      img.onload = () => {
        try {
          const maxW = 1280;
          let targetW = img.naturalWidth || 943;
          let targetH = img.naturalHeight || 460;
          if (targetW > maxW) {
            const ratio = maxW / targetW;
            targetW = Math.round(targetW * ratio);
            targetH = Math.round(targetH * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, targetW, targetH);
          const compressed = canvas.toDataURL("image/jpeg", 0.88);
          resolve(compressed);
        } catch (err) {
          resolve(rawDataUrl);
        }
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

function triggerQuickReplaceBanner(type, id) {
  pendingQuickReplaceTarget = { type, id };
  const fileInput = document.getElementById("admin-quick-replace-file-input");
  if (fileInput) {
    fileInput.value = "";
    fileInput.click();
  }
}

async function handleQuickReplaceBannerFileSelected(event) {
  const file = event.target?.files?.[0];
  if (!file || !pendingQuickReplaceTarget) return;

  try {
    showToast("Uploading & optimizing banner from your device...");
    const dataUrl = await readAndCompressBannerFile(file);
    const { type, id } = pendingQuickReplaceTarget;

    if (type === "hero") {
      const banners = Store.getBanners();
      const idx = banners.findIndex(b => b.id === id);
      if (idx !== -1) {
        banners[idx].image = dataUrl;
        banners[idx].isFullPoster = true;
        if (banners[idx].slotKey) {
          const overrides = getSavedBannerSlotOverrides();
          overrides[banners[idx].slotKey] = dataUrl;
          localStorage.setItem("fk_swappable_banner_urls", JSON.stringify(overrides));
          Store.syncToServer({ swappableBanners: overrides });
        }
        Store.saveBanners(banners);
        renderHeroBanners();
        renderAdminCampaignsTab();
        showToast("Hero banner updated from your device (943×460 Full Poster)!");
      }
    } else if (type === "celeb") {
      const campaigns = Store.getCelebrityCampaigns();
      const idx = campaigns.findIndex(c => c.id === id);
      if (idx !== -1) {
        campaigns[idx].image = dataUrl;
        campaigns[idx].isFullPoster = true;
        if (campaigns[idx].slotKey) {
          const overrides = getSavedBannerSlotOverrides();
          overrides[campaigns[idx].slotKey] = dataUrl;
          localStorage.setItem("fk_swappable_banner_urls", JSON.stringify(overrides));
          Store.syncToServer({ swappableBanners: overrides });
        }
        Store.saveCelebrityCampaigns(campaigns);
        renderCelebrityPromoBanners();
        renderAdminCampaignsTab();
        showToast("Promotional poster updated from your device!");
      }
    } else if (type === "slot") {
      const overrides = getSavedBannerSlotOverrides();
      overrides[id] = dataUrl;
      localStorage.setItem("fk_swappable_banner_urls", JSON.stringify(overrides));
      Store.syncToServer({ swappableBanners: overrides });
      applySavedBannerSlotUrls();
      renderAdminCampaignsTab();
      showToast(`Replaced banner slot "${id}" from device!`);
    }
  } catch (err) {
    showToast(err.message || "Could not process image file.");
  } finally {
    pendingQuickReplaceTarget = null;
  }
}

async function handleNewBannerFilePreview(event, previewWrapId, textInputId) {
  const file = event.target?.files?.[0];
  if (!file) return;
  try {
    const dataUrl = await readAndCompressBannerFile(file);
    const textInput = document.getElementById(textInputId);
    if (textInput) {
      textInput.value = dataUrl;
    }
    const previewWrap = document.getElementById(previewWrapId);
    if (previewWrap) {
      previewWrap.style.display = "block";
      const img = previewWrap.querySelector("img");
      if (img) img.src = dataUrl;
    }
    showToast("Banner image loaded from your device — ready to publish!");
  } catch (err) {
    showToast(err.message || "Could not load selected image.");
  }
}

function updateBannerCategoryAdmin(type, id, newCat) {
  if (type === "hero") {
    const banners = Store.getBanners();
    const found = banners.find(b => b.id === id);
    if (found) {
      found.category = newCat;
      Store.saveBanners(banners);
      renderHeroBanners();
      showToast(`Slide target category set to ${newCat}`);
    }
  } else if (type === "celeb") {
    const campaigns = Store.getCelebrityCampaigns();
    const found = campaigns.find(c => c.id === id);
    if (found) {
      found.targetCategory = newCat;
      found.category = newCat;
      Store.saveCelebrityCampaigns(campaigns);
      renderCelebrityPromoBanners();
      showToast(`Poster target category set to ${newCat}`);
    }
  }
}

function toggleBannerPosterModeAdmin(type, id) {
  if (type === "hero") {
    const banners = Store.getBanners();
    const found = banners.find(b => b.id === id);
    if (found) {
      found.isFullPoster = !isBannerFullPosterMode(found);
      Store.saveBanners(banners);
      renderHeroBanners();
      renderAdminCampaignsTab();
      showToast(found.isFullPoster ? "Switched to 943×460 Full Graphic Poster mode!" : "Switched to Split Text + Image mode!");
    }
  } else if (type === "celeb") {
    const campaigns = Store.getCelebrityCampaigns();
    const found = campaigns.find(c => c.id === id);
    if (found) {
      found.isFullPoster = !isBannerFullPosterMode(found);
      Store.saveCelebrityCampaigns(campaigns);
      renderCelebrityPromoBanners();
      renderAdminCampaignsTab();
      showToast(found.isFullPoster ? "Switched to 943×460 Full Graphic Poster mode!" : "Switched to Split Text + Image mode!");
    }
  }
}

function renderAdminCampaignsTab() {
  const categories = ["all", "Mobiles", "Electronics", "Appliances", "Fashion", "Beauty", "Home", "Toys", "Sports", "Grocery"];

  const bannersEl = document.getElementById("admin-banners-list");
  if (bannersEl) {
    const banners = Store.getBanners();
    bannersEl.innerHTML = banners
      .map((b, idx) => {
        const fullPoster = isBannerFullPosterMode(b);
        const curCat = b.category || "all";
        return `
      <div style="background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
        <div style="position: relative; width: 100%; aspect-ratio: 943 / 460; background: #0f172a; border-radius: 8px; overflow: hidden; border: 1px solid #475569;">
          <img src="${b.image}" alt="${escapeHTML(b.title || "Slide")}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="handleImageError(this, '${curCat}')" />
          <span style="position: absolute; top: 6px; left: 6px; background: rgba(15, 23, 42, 0.85); color: #38bdf8; font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 4px;">Slide #${idx + 1} · ${fullPoster ? "943×460 Full Poster" : "Split Banner"}</span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
          <div style="font-size: 12px; font-weight: 700; color: #f8fafc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            ${escapeHTML(b.title || b.tag || `Hero Banner #${idx + 1}`)}
          </div>
          <select onchange="updateBannerCategoryAdmin('hero', '${b.id}', this.value)" style="background: #0f172a; color: #cbd5e1; border: 1px solid #334155; border-radius: 4px; padding: 3px 6px; font-size: 11px;">
            ${categories.map(cat => `<option value="${cat}" ${curCat === cat ? "selected" : ""}>${cat === "all" ? "All Categories" : cat}</option>`).join("")}
          </select>
        </div>
        <div style="display: flex; gap: 6px; flex-wrap: wrap;">
          <button type="button" onclick="triggerQuickReplaceBanner('hero', '${b.id}')" class="admin-btn primary" style="flex: 1; padding: 6px 10px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; gap: 5px;">
            <i class="fas fa-upload"></i> Upload from Device
          </button>
          <button type="button" onclick="toggleBannerPosterModeAdmin('hero', '${b.id}')" class="admin-btn" style="background: #334155; color: #e2e8f0; padding: 6px 8px; font-size: 10.5px;" title="Toggle Full 943x460 Poster vs Split Layout">
            ${fullPoster ? "Full Poster" : "Split Mode"}
          </button>
          <button type="button" onclick="deleteBannerAdmin('${b.id}')" class="admin-btn danger" style="padding: 6px 9px; font-size: 11px;" title="Remove Slide">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    `;
      })
      .join("");
  }

  const celebEl = document.getElementById("admin-celeb-campaigns-list") || document.getElementById("admin-celebrity-campaigns-list");
  if (celebEl) {
    const campaigns = Store.getCelebrityCampaigns();
    celebEl.innerHTML = campaigns
      .map((c, idx) => {
        const cName = c.celebrityName || c.star || "Flipkart Promo";
        const cTitle = c.campaignTitle || c.campaign || "Featured Poster";
        const cCat = c.targetCategory || c.category || "all";
        const fullPoster = isBannerFullPosterMode(c);
        return `
      <div style="background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
        <div style="position: relative; width: 100%; aspect-ratio: 943 / 460; background: #0f172a; border-radius: 8px; overflow: hidden; border: 1px solid #475569;">
          <img src="${c.image}" alt="${escapeHTML(cTitle)}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="handleImageError(this, '${cCat}')" />
          <span style="position: absolute; top: 6px; left: 6px; background: rgba(15, 23, 42, 0.85); color: #fbbf24; font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 4px;">Poster #${idx + 1} · ${fullPoster ? "943×460 Full Poster" : "Split Card"}</span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
          <div style="font-size: 12px; font-weight: 700; color: #f8fafc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <span style="color: #fbbf24;">${escapeHTML(cName)}:</span> ${escapeHTML(cTitle)}
          </div>
          <select onchange="updateBannerCategoryAdmin('celeb', '${c.id}', this.value)" style="background: #0f172a; color: #cbd5e1; border: 1px solid #334155; border-radius: 4px; padding: 3px 6px; font-size: 11px;">
            ${categories.map(cat => `<option value="${cat}" ${cCat === cat ? "selected" : ""}>${cat === "all" ? "All Categories" : cat}</option>`).join("")}
          </select>
        </div>
        <div style="display: flex; gap: 6px; flex-wrap: wrap;">
          <button type="button" onclick="triggerQuickReplaceBanner('celeb', '${c.id}')" class="admin-btn primary" style="flex: 1; padding: 6px 10px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; gap: 5px;">
            <i class="fas fa-upload"></i> Upload from Device
          </button>
          <button type="button" onclick="toggleBannerPosterModeAdmin('celeb', '${c.id}')" class="admin-btn" style="background: #334155; color: #e2e8f0; padding: 6px 8px; font-size: 10.5px;">
            ${fullPoster ? "Full Poster" : "Split Mode"}
          </button>
          <button type="button" onclick="deleteCelebrityCampaignAdmin('${c.id}')" class="admin-btn danger" style="padding: 6px 9px; font-size: 11px;" title="Remove Poster">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    `;
      })
      .join("");
  }
}

function handleAddCelebrityCampaignAdmin(e) {
  e.preventDefault();
  const starEl = document.getElementById("admin-celeb-star") || document.getElementById("admin-celeb-name");
  const titleEl = document.getElementById("admin-celeb-campaign") || document.getElementById("admin-celeb-title");
  const catEl = document.getElementById("admin-celeb-category") || document.getElementById("admin-celeb-cat");
  const schedEl = document.getElementById("admin-celeb-schedule") || document.getElementById("admin-celeb-sub");
  const imgEl = document.getElementById("admin-celeb-image") || document.getElementById("admin-celeb-img");

  const celebrityName = (starEl?.value || "").trim() || "Big Billion Days";
  const campaignTitle = (titleEl?.value || "").trim() || "Early Bird Deals Live Now";
  const targetCategory = (catEl?.value || "Electronics").trim();
  const subtitle = (schedEl?.value || "").trim() || "All Gadgets & Products Slashed Under ₹900";
  const image = (imgEl?.value || "").trim();

  if (!isValidImageSource(image)) {
    showToast("Please upload an image from your device or paste a valid image URL.");
    return;
  }

  const campaigns = Store.getCelebrityCampaigns();
  campaigns.unshift({
    id: "camp-" + Date.now(),
    celebrityName,
    star: celebrityName,
    campaignTitle,
    campaign: campaignTitle,
    subtitle,
    schedule: subtitle,
    targetCategory,
    category: targetCategory,
    image,
    isFullPoster: true,
    gradient: "linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)"
  });
  Store.saveCelebrityCampaigns(campaigns);
  renderCelebrityPromoBanners();
  renderAdminCampaignsTab();

  if (starEl) starEl.value = "";
  if (titleEl) titleEl.value = "";
  if (schedEl) schedEl.value = "";
  if (imgEl) imgEl.value = "";
  const previewWrap = document.getElementById("admin-celeb-upload-preview");
  if (previewWrap) previewWrap.style.display = "none";

  showToast(`Published new promotional poster (${celebrityName})!`);
}

function deleteCelebrityCampaignAdmin(id) {
  let campaigns = Store.getCelebrityCampaigns();
  if (campaigns.length <= 1) {
    showToast("At least 1 promotional poster must remain active.");
    return;
  }
  campaigns = campaigns.filter(c => c.id !== id);
  Store.saveCelebrityCampaigns(campaigns);
  renderCelebrityPromoBanners();
  renderAdminCampaignsTab();
  showToast("Promotional poster removed.");
}

function renderAdminOrdersTable() {
  const orders = Store.getOrders();
  const tbody = document.getElementById("admin-orders-tbody");
  if (!tbody) return;

  const statuses = [
    "Placed",
    "Confirmed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
    "Cancelled (Refund Initiated)",
    "Return Requested (Pickup Scheduled)",
    "Refund Approved & Completed"
  ];

  tbody.innerHTML = orders
    .map(
      o => `
    <tr>
      <td style="font-family: monospace; color: #38bdf8;">#${o.id}</td>
      <td>${o.customer || "Customer"}</td>
      <td>${(o.items || []).length} item(s)</td>
      <td style="font-weight: 700;">${formatINR(o.total)}</td>
      <td>
        <select onchange="updateOrderStatusAdmin('${o.id}', this.value)" style="background: #0f172a; color: #f8fafc; border: 1px solid #334155; padding: 5px 8px; border-radius: 2px; font-size: 12px;">
          ${statuses
            .map(s => `<option value="${s}" ${o.status === s ? "selected" : ""}>${s}</option>`)
            .join("")}
        </select>
      </td>
      <td>${o.date}</td>
    </tr>
  `
    )
    .join("");
}

function updateOrderStatusAdmin(orderId, newStatus) {
  const orders = Store.getOrders();
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    Store.saveOrders(orders);
    showToast(`Order #${orderId} updated to "${newStatus}"`);
  }
}

async function renderAdminCustomersTable() {
  const tbody = document.getElementById("admin-customers-tbody");
  if (tbody && adminSessionToken) {
    try {
      const res = await fetch("/api/admin/customers", {
        headers: { Authorization: `Bearer ${adminSessionToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        const customers = data.customers || [];

        tbody.innerHTML = customers
          .map(
            c => `
          <tr>
            <td style="font-family: monospace; color: #94a3b8;">${c.id}</td>
            <td style="font-weight: 600; color: #f8fafc;">${c.name}</td>
            <td>${c.email}</td>
            <td>${c.mobile}</td>
            <td>
              <span style="padding: 2px 8px; border-radius: 2px; font-size: 11px; font-weight: 700; background: ${c.status === "Active" ? "#14532d" : "#7f1d1d"}; color: ${c.status === "Active" ? "#86efac" : "#fca5a5"};">
                ${c.status}
              </span>
            </td>
            <td>
              <button class="admin-btn ${c.status === "Active" ? "danger" : "primary"}" style="font-size: 11px; padding: 4px 10px;" onclick="toggleCustomerStatusAdmin('${c.id}', '${c.status === "Active" ? "Suspended" : "Active"}')">
                ${c.status === "Active" ? "Suspend Account" : "Activate Account"}
              </button>
            </td>
          </tr>
        `
          )
          .join("");
      }
    } catch (e) {}
  }

  // Render Customer Reviews Moderation
  const revListEl = document.getElementById("admin-reviews-moderation-list");
  if (revListEl) {
    const allReviews = JSON.parse(localStorage.getItem("fk_reviews") || "{}");
    const entries = [];
    Object.entries(allReviews).forEach(([pid, arr]) => {
      (arr || []).forEach((r, idx) => entries.push({ pid, idx, ...r }));
    });
    if (entries.length === 0) {
      revListEl.innerHTML = `<div style="padding: 8px 0; color: #94a3b8;">Default verified buyer reviews active across all products. Newly submitted customer reviews will appear here for moderation.</div>`;
    } else {
      revListEl.innerHTML = entries
        .map(
          item => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #1e293b;">
          <div>
            <strong style="color: #f8fafc;">${item.author}</strong> (${item.rating} ★) on <span style="color: #38bdf8;">${item.pid}</span>: "${item.title}" — ${item.comment}
          </div>
          <button onclick="deleteReviewAdmin('${item.pid}', ${item.idx})" class="admin-btn danger" style="padding: 3px 8px; font-size: 10px;">Delete Review</button>
        </div>
      `
        )
        .join("");
    }
  }
}

function deleteReviewAdmin(productId, reviewIdx) {
  const allReviews = JSON.parse(localStorage.getItem("fk_reviews") || "{}");
  if (allReviews[productId]) {
    allReviews[productId].splice(reviewIdx, 1);
    localStorage.setItem("fk_reviews", JSON.stringify(allReviews));
    Store.syncToServer({ reviews: allReviews });
    renderAdminCustomersTable();
    showToast("Customer review removed by moderator.");
  }
}

async function toggleCustomerStatusAdmin(customerId, nextStatus) {
  if (!adminSessionToken) return;
  try {
    const res = await fetch(`/api/admin/customers/${customerId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${adminSessionToken}`
      },
      body: JSON.stringify({ status: nextStatus })
    });
    if (res.ok) {
      renderAdminCustomersTable();
      showToast(`Customer account status updated to ${nextStatus}`);
    }
  } catch (e) {}
}

function renderAdminStoreSettingsTab() {
  // Render coupons
  const couponsEl = document.getElementById("admin-coupons-list");
  if (couponsEl) {
    const coupons = Store.getCoupons();
    couponsEl.innerHTML = coupons
      .map(
        c => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid #1e293b;">
        <span><strong style="color: #4ade80;">${c.code}</strong> — ${c.discountPercent}% Off</span>
        <button onclick="deleteCouponAdmin('${c.code}')" class="admin-btn danger" style="padding: 2px 8px; font-size: 10px;">Delete</button>
      </div>
    `
      )
      .join("");
  }

  const settings = Store.getSettings();
  const delIn = document.getElementById("admin-setting-delivery");
  const thrIn = document.getElementById("admin-setting-threshold");
  const pkgIn = document.getElementById("admin-setting-packaging");
  if (delIn) delIn.value = settings.deliveryFee;
  if (thrIn) thrIn.value = settings.freeDeliveryThreshold;
  if (pkgIn) pkgIn.value = settings.packagingFee;
}

function handleAddCouponAdmin(e) {
  e.preventDefault();
  const code = document.getElementById("admin-coupon-code").value.trim().toUpperCase();
  const discountPercent = Number(document.getElementById("admin-coupon-pct").value || 10);
  if (!code) return;
  const coupons = Store.getCoupons().filter(c => c.code.toUpperCase() !== code);
  coupons.push({ code, discountPercent, description: `${discountPercent}% promotional discount` });
  Store.saveCoupons(coupons);
  renderAdminStoreSettingsTab();
  showToast(`Coupon ${code} (${discountPercent}% off) saved!`);
}

function deleteCouponAdmin(code) {
  const coupons = Store.getCoupons().filter(c => c.code !== code);
  Store.saveCoupons(coupons);
  renderAdminStoreSettingsTab();
  showToast(`Coupon ${code} deleted.`);
}

function handleSaveDeliverySettings(e) {
  e.preventDefault();
  const deliveryFee = Number(document.getElementById("admin-setting-delivery").value || 0);
  const freeDeliveryThreshold = Number(document.getElementById("admin-setting-threshold").value || 0);
  const packagingFee = Number(document.getElementById("admin-setting-packaging").value || 0);
  Store.saveSettings({ deliveryFee, freeDeliveryThreshold, packagingFee });
  showToast("Delivery & packaging settings updated!");
}

function handleSaveWebsiteConfigAdmin(e) {
  e.preventDefault();
  const input = document.getElementById("admin-setting-announcement");
  if (!input || !input.value.trim()) return;
  const text = input.value.trim();
  localStorage.setItem("fk_announcement_text", text);
  const bannerText = document.getElementById("top-announcement-text");
  if (bannerText) bannerText.textContent = text;
  showToast("Storefront announcement bar updated!");
}

function handleAddBannerAdmin(e) {
  e.preventDefault();
  const tagEl = document.getElementById("admin-banner-tag");
  const titleEl = document.getElementById("admin-banner-title");
  const descEl = document.getElementById("admin-banner-desc");
  const imgEl = document.getElementById("admin-banner-img");
  const catEl = document.getElementById("admin-banner-category");
  const fullPosterCb = document.getElementById("admin-banner-full-poster-mode");

  const tag = (tagEl?.value || "").trim() || "EARLY BIRD DEALS";
  const title = (titleEl?.value || "").trim() || "Early Bird Deals Live Now — Grab Mega Discounts";
  const desc = (descEl?.value || "").trim() || "Every Product & Gadget Slashed Under ₹900";
  const image = (imgEl?.value || "").trim();
  const category = (catEl?.value || "all").trim();
  const isFullPoster = fullPosterCb ? Boolean(fullPosterCb.checked) : true;

  if (!isValidImageSource(image)) {
    showToast("Please upload a banner image from your device or enter a valid image URL.");
    return;
  }

  const banners = Store.getBanners();
  banners.unshift({
    id: "ban-" + Date.now(),
    slotKey: "hero-slide-" + Date.now(),
    tag,
    title,
    offer: "All Under ₹900*",
    desc,
    image,
    bg: "linear-gradient(135deg, #1e3a8a, #0f172a)",
    category,
    isFullPoster
  });
  Store.saveBanners(banners);
  renderHeroBanners();
  renderAdminCampaignsTab();

  if (tagEl) tagEl.value = "";
  if (titleEl) titleEl.value = "";
  if (descEl) descEl.value = "";
  if (imgEl) imgEl.value = "";
  const previewWrap = document.getElementById("admin-banner-upload-preview");
  if (previewWrap) previewWrap.style.display = "none";

  showToast("New homepage hero banner uploaded & published!");
}

function deleteBannerAdmin(id) {
  let banners = Store.getBanners();
  if (banners.length <= 1) {
    showToast("At least 1 homepage banner must remain active.");
    return;
  }
  banners = banners.filter(b => b.id !== id);
  Store.saveBanners(banners);
  renderHeroBanners();
  renderAdminCampaignsTab();
  showToast("Banner removed.");
}

async function handleAdminPasswordChange(e) {
  e.preventDefault();
  const currentPassword = document.getElementById("admin-curr-pass").value;
  const newPassword = document.getElementById("admin-new-pass").value;
  if (!adminSessionToken) return;

  try {
    const res = await fetch("/api/admin/change-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${adminSessionToken}`
      },
      body: JSON.stringify({ currentPassword, newPassword })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Failed to update password.");
    } else {
      const warnEl = document.getElementById("admin-password-warning");
      if (warnEl) warnEl.style.display = "none";
      document.getElementById("admin-curr-pass").value = "";
      document.getElementById("admin-new-pass").value = "";
      showToast("Administrator password rotated and hardened!");
    }
  } catch (err) {
    showToast("Error communicating with server.");
  }
}

function handleBulkDiscountAdmin(e) {
  e.preventDefault();
  const cat = document.getElementById("admin-bulk-cat").value;
  const discountPct = Number(document.getElementById("admin-bulk-pct").value);

  const products = Store.getProducts();
  products.forEach(p => {
    if (cat === "all" || p.category.toLowerCase() === cat.toLowerCase()) {
      const baseRef = p.referenceSellingPrice || p.originalPrice;
      p.discountPercentage = discountPct;
      p.price = roundMoney(baseRef * (1 - discountPct / 100));
    }
  });

  Store.saveProducts(products);
  renderAdminOverview();
  renderHomepageSections();
  showToast(`Applied ${discountPct}% discount across ${cat}!`);
}

// ================= TOAST NOTIFICATION HELPER =================
function showToast(message) {
  let toast = document.getElementById("fk-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "fk-toast";
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      background-color: #212121;
      color: white;
      padding: 12px 24px;
      font-size: 13px;
      font-weight: 500;
      border-radius: 4px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.35);
      z-index: 3000;
      transition: opacity 0.3s;
      pointer-events: none;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = "1";
  setTimeout(() => {
    toast.style.opacity = "0";
  }, 2600);
}

// ================= DOM INITIALIZATION =================
document.addEventListener("DOMContentLoaded", function () {
  const savedAnnouncement = localStorage.getItem("fk_announcement_text");
  if (savedAnnouncement) {
    const bannerText = document.getElementById("top-announcement-text");
    if (bannerText) bannerText.textContent = savedAnnouncement;
  }

  loadSavedCustomerSession();
  Store.updateCounters();
  initHeroSlider();
  renderHomepageSections();
  initSearchAutocomplete();
  renderCompareTray();

  // Deal of the Day live countdown timer
  let hours = 14,
    minutes = 22,
    seconds = 15;
  setInterval(() => {
    if (seconds > 0) seconds--;
    else if (minutes > 0) {
      minutes--;
      seconds = 59;
    } else if (hours > 0) {
      hours--;
      minutes = 59;
      seconds = 59;
    }
    const timerEl = document.getElementById("countdown-timer");
    if (timerEl) {
      timerEl.textContent = `${String(hours).padStart(2, "0")} : ${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")} Left`;
    }
  }, 1000);
});

// Expose functions to global window scope for HTML inline handlers
window.Store = Store;
window.formatINR = formatINR;
window.showPage = showPage;
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.switchAuthMode = switchAuthMode;
window.togglePasswordVisibility = togglePasswordVisibility;
window.handleCustomerLoginSubmit = handleCustomerLoginSubmit;
window.handleCustomerRegisterSubmit = handleCustomerRegisterSubmit;
window.handlePasswordResetSubmit = handlePasswordResetSubmit;
window.handleCustomerLogout = handleCustomerLogout;
window.openDiscreetAdminAuth = openDiscreetAdminAuth;
window.handleAdminLoginSubmit = handleAdminLoginSubmit;
window.handleAdminLogout = handleAdminLogout;
window.openCartPage = openCartPage;
window.openMyOrdersPage = openMyOrdersPage;
window.openWishlistPage = openWishlistPage;
window.openAccountPage = openAccountPage;
window.switchAccountTab = switchAccountTab;
window.handleSaveProfile = handleSaveProfile;
window.handleAddAddress = handleAddAddress;
window.deleteSavedAddress = deleteSavedAddress;
window.handleCreateSavedList = handleCreateSavedList;
window.addAllListToCart = addAllListToCart;
window.saveProductToDefaultList = saveProductToDefaultList;
window.claimReferralReward = claimReferralReward;
window.redeemSuperCoinsReward = redeemSuperCoinsReward;
window.handleAddGiftCard = handleAddGiftCard;
window.toggleSupportChat = toggleSupportChat;
window.sendQuickSupportQuery = sendQuickSupportQuery;
window.handleSupportChatSubmit = handleSupportChatSubmit;
window.openComparePage = openComparePage;
window.toggleCompareProduct = toggleCompareProduct;
window.clearCompareList = clearCompareList;
window.clearRecentlyViewed = clearRecentlyViewed;
window.openAdminDashboard = openAdminDashboard;
window.switchAdminTab = switchAdminTab;
window.toggle90PriceMigration = toggle90PriceMigration;
window.openAdminProductModal = openAdminProductModal;
window.handleSaveProductAdmin = handleSaveProductAdmin;
window.openProductDetailPage = openProductDetailPage;
window.switchPDPMainImage = switchPDPMainImage;
window.selectPDPVariant = selectPDPVariant;
window.subscribePriceAlert = subscribePriceAlert;
window.handleAddQASubmit = handleAddQASubmit;
window.handleAddReviewSubmit = handleAddReviewSubmit;
window.openCategoryPage = openCategoryPage;
window.openSubcategoryPage = openSubcategoryPage;
window.loadMorePLPProducts = loadMorePLPProducts;
window.startVoiceSearch = startVoiceSearch;
window.filterByBrand = filterByBrand;
window.resetPLPFilters = resetPLPFilters;
window.applyPLPCombinedFilters = applyPLPCombinedFilters;
window.addToCart = addToCart;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.toggleWishlist = toggleWishlist;
window.applyCouponCode = applyCouponCode;
window.openCheckoutPage = openCheckoutPage;
window.renderCheckoutSummary = renderCheckoutSummary;
window.confirmOrderPlacement = confirmOrderPlacement;
window.customerCancelOrder = customerCancelOrder;
window.customerRequestReturn = customerRequestReturn;
window.openOrderTracking = openOrderTracking;
window.openOrderInvoice = openOrderInvoice;
window.openLatestOrderInvoice = openLatestOrderInvoice;
window.checkPincode = checkPincode;
window.sortPLP = sortPLP;
window.filterProductsByPrice = filterProductsByPrice;
window.renderAdminOverview = renderAdminOverview;
window.renderAdminProductsTable = renderAdminProductsTable;
window.renderAdminCampaignsTab = renderAdminCampaignsTab;
window.handleAddCelebrityCampaignAdmin = handleAddCelebrityCampaignAdmin;
window.deleteCelebrityCampaignAdmin = deleteCelebrityCampaignAdmin;
window.handleBulkDiscountAdmin = handleBulkDiscountAdmin;
window.deleteProductAdmin = deleteProductAdmin;
window.editProductAdmin = editProductAdmin;
window.editStockAdmin = editStockAdmin;
window.resetCatalogAdmin = resetCatalogAdmin;
window.updateOrderStatusAdmin = updateOrderStatusAdmin;
window.toggleCustomerStatusAdmin = toggleCustomerStatusAdmin;
window.deleteReviewAdmin = deleteReviewAdmin;
window.handleAddCouponAdmin = handleAddCouponAdmin;
window.deleteCouponAdmin = deleteCouponAdmin;
window.handleSaveDeliverySettings = handleSaveDeliverySettings;
window.handleSaveWebsiteConfigAdmin = handleSaveWebsiteConfigAdmin;
window.handleAddBannerAdmin = handleAddBannerAdmin;
window.deleteBannerAdmin = deleteBannerAdmin;
window.handleAdminPasswordChange = handleAdminPasswordChange;
// ================= VERIFIED CUSTOMER REVIEWS ACROSS ALL PAGES & LOCATION SELECTOR =================
let currentGlobalReviewFilter = "all";

function getAggregatedSiteReviews(filterVal = "all") {
  const products = Store.getProducts();
  const featuredProds = [
    products.find(p => p.id === "prod-oppo-reno16c"),
    products.find(p => p.id === "prod-samsung-s25-mint"),
    products.find(p => p.id === "prod-moto-edge70"),
    products.find(p => p.id === "prod-nothing-4b"),
    products.find(p => p.id === "prod-ps5-pro-2tb"),
    products.find(p => p.id === "prod-macbook-m4-max"),
    products.find(p => p.id === "prod-lg-oled-c4-65"),
    products.find(p => p.id === "prod-dyson-gen5"),
    ...products.filter(p => p.category === "Fashion" || p.category === "Appliances").slice(0, 4)
  ].filter(Boolean);

  const combined = [];
  featuredProds.forEach(prod => {
    const revs = Store.getReviews(prod.id);
    revs.forEach((r, idx) => {
      combined.push({
        id: `${prod.id}-rev-${idx}`,
        productId: prod.id,
        productName: prod.name,
        productImage: prod.image,
        productPrice: prod.price,
        productDiscount: prod.isNewLaunch ? 92 : prod.discountPercentage || 90,
        category: prod.category,
        author: r.author || "Verified Flipkart Buyer",
        city: r.city || "Bengaluru",
        rating: Number(r.rating || 5),
        title: r.title || "Terrific Purchase!",
        comment: r.comment || "100% genuine Flipkart Assured product with superfast Ekart delivery.",
        date: r.date || "2 days ago",
        helpful: r.helpful || 24 + idx * 9
      });
    });
  });

  if (filterVal && filterVal !== "all") {
    if (filterVal === "5") {
      return combined.filter(item => item.rating === 5);
    }
    return combined.filter(item => item.category.toLowerCase() === filterVal.toLowerCase());
  }
  return combined;
}

function buildReviewCardHTML(rev) {
  return `
    <div class="fk-review-card">
      <div class="fk-review-prod-strip" onclick="openProductDetailPage('${rev.productId}')">
        <img src="${rev.productImage}" alt="${rev.productName}" onerror="handleImageError(this, '${rev.category || "Electronics"}')">
        <div class="fk-review-prod-info">
          <div class="fk-review-prod-name">${rev.productName}</div>
          <div class="fk-review-prod-price">${formatINR(rev.productPrice)} · ${rev.productDiscount}% Off</div>
        </div>
      </div>
      <div class="fk-review-rating-line">
        <span class="fk-review-star-badge ${rev.rating === 4 ? "good" : ""}">${rev.rating} <i class="fas fa-star" style="font-size: 9px;"></i></span>
        <span class="fk-review-headline">${rev.title}</span>
      </div>
      <p class="fk-review-body">${rev.comment}</p>
      <div class="fk-review-meta">
        <span class="fk-review-buyer">
          <strong>${rev.author}</strong> (${rev.city})
          <i class="fas fa-check-circle"></i> Certified Buyer · ${rev.date}
        </span>
        <button type="button" class="fk-rev-helpful-btn" onclick="voteReviewHelpful(this, ${rev.helpful})">
          <i class="far fa-thumbs-up"></i> <span>${rev.helpful}</span>
        </button>
      </div>
    </div>
  `;
}

function filterGlobalReviews(filterVal, btnEl) {
  currentGlobalReviewFilter = filterVal || "all";
  document.querySelectorAll(".fk-rev-filter-btn").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderReviewsAcrossAllPages(currentGlobalReviewFilter);
}

function renderReviewsAcrossAllPages(categoryHint = null) {
  const effectiveFilter = categoryHint || currentGlobalReviewFilter || "all";
  const allRevs = getAggregatedSiteReviews(effectiveFilter);
  const fallbackRevs = allRevs.length > 0 ? allRevs : getAggregatedSiteReviews("all");

  // 1. Homepage Reviews Grid (supports both #homepage-reviews-showcase and #homepage-reviews-grid)
  const homeShowcase = document.getElementById("homepage-reviews-showcase");
  const homeGrid = document.getElementById("homepage-reviews-grid");
  const homeHTML = fallbackRevs.slice(0, 8).map(r => buildReviewCardHTML(r)).join("");
  if (homeShowcase) homeShowcase.innerHTML = homeHTML;
  if (homeGrid) homeGrid.innerHTML = homeHTML;

  // 2. All Secondary Page Review Containers (PLP, Cart, Wishlist, Compare, Support)
  const pageTargets = [
    { id: "plp-reviews-showcase", title: "Verified Customer Reviews in This Category", count: 4 },
    { id: "cart-reviews-showcase", title: "Why 50 Crore+ Indian Shoppers Trust Flipkart Assured", count: 4 },
    { id: "wishlist-reviews-showcase", title: "Top Customer Reviews on Trending Deals", count: 4 },
    { id: "compare-reviews-showcase", title: "Verified Buyer Comparison & Value Reviews", count: 4 },
    { id: "support-reviews-showcase", title: "Recent Customer Support & Ekart Delivery Reviews", count: 4 }
  ];

  pageTargets.forEach(target => {
    const container = document.getElementById(target.id);
    if (container) {
      const slice = fallbackRevs.slice(0, target.count);
      container.innerHTML = `
        <div class="fk-page-reviews-header">
          <div class="fk-page-reviews-title">
            <span class="fk-rev-overall-pill">4.8 <i class="fas fa-star"></i></span>
            <div>
              <h3>${target.title}</h3>
              <p>100% Certified Buyers · 7-Day Doorstep Replacement · Slashed 92% New Launch Deals</p>
            </div>
          </div>
          <button class="fk-write-review-btn-top" onclick="openQuickReviewModal()"><i class="fas fa-pen"></i> Write a Review</button>
        </div>
        <div class="fk-reviews-grid">
          ${slice.map(r => buildReviewCardHTML(r)).join("")}
        </div>
      `;
    }
  });
}

function voteReviewHelpful(btnEl, currentCount) {
  if (!btnEl || btnEl.classList.contains("voted")) return;
  btnEl.classList.add("voted");
  const span = btnEl.querySelector("span");
  if (span) span.textContent = Number(currentCount) + 1;
  showToast("Marked review as Helpful!");
}

function openQuickReviewModal(defaultProductId = null) {
  const modal = document.getElementById("quick-review-modal");
  const selectEl = document.getElementById("quick-rev-product");
  if (!modal || !selectEl) return;

  const products = Store.getProducts().slice(0, 40);
  selectEl.innerHTML = products
    .map(
      p =>
        `<option value="${p.id}" ${p.id === defaultProductId ? "selected" : ""}>${p.name} (${formatINR(p.price)})</option>`
    )
    .join("");

  modal.style.display = "flex";
}

function handleQuickReviewSubmit(e) {
  e.preventDefault();
  const productId = document.getElementById("quick-rev-product").value;
  const rating = Number(document.getElementById("quick-rev-rating").value || 5);
  const title = document.getElementById("quick-rev-title").value.trim();
  const comment = document.getElementById("quick-rev-comment").value.trim();
  const authorInput = document.getElementById("quick-rev-author");
  const author =
    authorInput && authorInput.value.trim()
      ? authorInput.value.trim()
      : currentCustomer
        ? currentCustomer.name
        : "Priya Sharma";

  Store.addReview(productId, {
    author,
    city: "Bengaluru",
    rating,
    title,
    comment,
    date: "Just now",
    verified: true,
    helpful: 1
  });

  document.getElementById("quick-rev-title").value = "";
  document.getElementById("quick-rev-comment").value = "";
  document.getElementById("quick-review-modal").style.display = "none";

  renderReviewsAcrossAllPages();
  if (currentPDPProductId === productId && document.getElementById("pdp-page-view").style.display === "block") {
    openProductDetailPage(productId);
  }
  showToast("Thank you! Your verified review is now live across Flipkart.");
}

function openDeliveryLocationModal() {
  const modal = document.getElementById("delivery-location-modal");
  const listEl =
    document.getElementById("delivery-modal-saved-list") ||
    document.getElementById("header-saved-addresses-list");
  if (!modal) return;

  const holderName = getAccountHolderName();
  if (listEl) {
    const addrs = getSavedAddressesList();

    listEl.innerHTML =
      addrs.length === 0
        ? `<div style="padding: 12px; text-align: center; font-size: 12.5px; color: #64748b; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 6px;">No saved addresses found. Enter a city below or add an address.</div>`
        : addrs
            .map(
              a => `
      <div onclick="selectHeaderSavedAddress('${a.city || ""}')" style="border: 1px solid #e2e8f0; padding: 10px 12px; border-radius: 4px; margin-bottom: 8px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; background: #f8fafc;">
        <div>
          <strong style="font-size: 13px; color: #212121;">${a.name || holderName}</strong>
          <span style="background: #e2e8f0; font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 2px; margin-left: 6px;">${a.type || "HOME"}</span>
          <div style="font-size: 12px; color: #475569; margin-top: 2px;">${a.addressLine || ""}, ${a.locality || ""}, ${a.city || ""}</div>
        </div>
        <span style="color: #2874f0; font-size: 12px; font-weight: 700;">Deliver Here</span>
      </div>
    `
            )
            .join("");
  }

  modal.style.display = "flex";
}

function selectHeaderSavedAddress(labelText) {
  const cleanLabel = String(labelText || "").replace(/\b\d{6}\b/g, "").trim();
  const labelEl = document.getElementById("header-address-label");
  if (labelEl) {
    labelEl.textContent = cleanLabel ? `Deliver to ${cleanLabel}` : "Add Delivery Location";
  }
  const modal = document.getElementById("delivery-location-modal");
  if (modal) modal.style.display = "none";
  if (cleanLabel) showToast(`Delivery location updated to ${cleanLabel}`);
}

function handleSetHeaderAddress(e) {
  e.preventDefault();
  const input =
    document.getElementById("header-custom-city-input") ||
    document.getElementById("header-location-input");
  if (!input || !input.value.trim()) return;
  const val = input.value.trim();
  selectHeaderSavedAddress(val);
  input.value = "";
}

// ================= EXACT FLIPKART CLONE INTERACTIVE FEATURES =================

// 1. Smart Phone Exchange & Trade-In Evaluator
function openSmartExchangeModal() {
  const modal = document.getElementById("fk-exchange-modal");
  if (!modal) return;
  updateExchangeQuotePreview();
  modal.style.display = "flex";
}

function updateExchangeQuotePreview() {
  const brandSel = document.getElementById("exch-brand");
  const condSel = document.getElementById("exch-condition");
  const quoteEl = document.getElementById("exch-quote-amount");
  if (!brandSel || !condSel || !quoteEl) return;

  const selectedOpt = brandSel.options[brandSel.selectedIndex];
  const baseVal = Number((selectedOpt && selectedOpt.getAttribute("data-base")) || 15000);
  const mult = Number(condSel.value || 1.0);
  const finalQuote = Math.round((baseVal * mult) / 50) * 50;
  quoteEl.textContent = formatINR(finalQuote);
}

function handleApplySmartExchange(e) {
  e.preventDefault();
  const brandSel = document.getElementById("exch-brand");
  const quoteEl = document.getElementById("exch-quote-amount");
  const brandName = brandSel ? brandSel.value : "Smartphone";
  const quoteText = quoteEl ? quoteEl.textContent : "₹16,500";

  const modal = document.getElementById("fk-exchange-modal");
  if (modal) modal.style.display = "none";

  appliedCouponCode = "SUPER90";
  showToast(`Smart Exchange Approved (${brandName}: Up to ${quoteText} credit + Extra 20% SUPER90 applied)!`);
  if (document.getElementById("pdp-page-view").style.display !== "block") {
    openCategoryPage("Mobiles");
  }
}

// 2. Flipkart No-Cost EMI & Bank Offers Calculator
function openEMICalculatorModal(defaultAmount = 6399) {
  const modal = document.getElementById("fk-emi-modal");
  const input = document.getElementById("emi-calc-amount");
  if (!modal) return;
  if (input && defaultAmount) input.value = Math.max(500, Math.round(Number(defaultAmount)));
  renderEMIPlansTable();
  modal.style.display = "flex";
}

function renderEMIPlansTable() {
  const input = document.getElementById("emi-calc-amount");
  const wrap = document.getElementById("emi-plans-table-wrap");
  if (!wrap) return;
  const amount = Math.max(500, Number((input && input.value) || 6399));

  const banks = [
    { name: "Flipkart Axis Bank Credit Card", perk: "5% Unlimited Cashback + No-Cost EMI", badge: "BESTSELLER" },
    { name: "SBI Credit Card & EMI", perk: "10% Instant Big Bang Diwali Discount", badge: "FESTIVAL PARTNER" },
    { name: "HDFC Bank EasyEMI", perk: "Zero Processing Fee on 3 & 6 Months", badge: "NO COST EMI" },
    { name: "ICICI Bank Coral / Sapphiro", perk: "Instant No-Cost EMI up to 12 Months", badge: "NO COST EMI" },
    { name: "Bajaj Finserv Insta EMI Card", perk: "₹0 Down Payment · Instant Approval", badge: "ZERO DOWN" }
  ];

  wrap.innerHTML = banks
    .map(
      b => `
    <div style="padding: 12px 14px; border-bottom: 1px solid #e2e8f0; background: #ffffff;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
        <strong style="font-size: 13px; color: #111827;"><i class="fas fa-university" style="color: #2874f0; margin-right: 6px;"></i>${b.name}</strong>
        <span style="background: #dcfce7; color: #15803d; font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 4px;">${b.badge}</span>
      </div>
      <div style="font-size: 11px; color: #475569; margin-bottom: 8px;">${b.perk}</div>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; font-size: 11px; text-align: center;">
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 5px; border-radius: 4px;"><strong>${formatINR(roundMoney(amount / 3))}/m</strong><br><span style="color: #16a34a;">3 Mos (0%)</span></div>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 5px; border-radius: 4px;"><strong>${formatINR(roundMoney(amount / 6))}/m</strong><br><span style="color: #16a34a;">6 Mos (0%)</span></div>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 5px; border-radius: 4px;"><strong>${formatINR(roundMoney(amount / 9))}/m</strong><br><span style="color: #16a34a;">9 Mos (0%)</span></div>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 5px; border-radius: 4px;"><strong>${formatINR(roundMoney(amount / 12))}/m</strong><br><span style="color: #16a34a;">12 Mos (0%)</span></div>
      </div>
    </div>
  `
    )
    .join("");
}

// 3. Flipkart Minutes — 12-Minute Hyperlocal Express Delivery Modal
function openMinutesExpressModal() {
  const modal = document.getElementById("fk-minutes-modal");
  const grid = document.getElementById("fk-minutes-items-grid");
  if (!modal || !grid) return;

  const products = Store.getProducts();
  const expressItems = [
    products.find(p => p.id === "prod-moto-tws-anc"),
    products.find(p => p.id === "prod-smart-band-gold"),
    ...products.filter(p => p.category === "Grocery" || p.category === "Beauty" || p.category === "Electronics").slice(0, 6)
  ].filter(Boolean);

  grid.innerHTML = expressItems
    .map(
      p => `
    <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px; display: flex; flex-direction: column; justify-content: space-between; background: #ffffff;">
      <div>
        <span style="background: #fef2f2; color: #be123c; font-size: 9.5px; font-weight: 800; padding: 2px 6px; border-radius: 4px;"><i class="fas fa-bolt"></i> 12 MINS</span>
        <div style="height: 85px; display: flex; align-items: center; justify-content: center; margin: 6px 0; cursor: pointer;" onclick="document.getElementById('fk-minutes-modal').style.display='none'; openProductDetailPage('${p.id}');">
          <img src="${p.image}" alt="${p.name}" style="max-height: 80px; max-width: 100%; object-fit: contain;" onerror="handleImageError(this, '${p.category}')">
        </div>
        <div style="font-size: 12px; font-weight: 700; color: #111827; line-height: 1.3; height: 32px; overflow: hidden;">${p.name}</div>
        <div style="margin-top: 4px; font-size: 13px; font-weight: 900; color: #15803d;">${formatINR(p.price)} <span style="font-size: 10px; color: #94a3b8; text-decoration: line-through;">${formatINR(p.referenceSellingPrice || p.originalPrice)}</span></div>
      </div>
      <button onclick="addToCart('${p.id}', 1)" style="margin-top: 8px; width: 100%; background: #be123c; color: white; border: none; padding: 6px; font-size: 11.5px; font-weight: 800; border-radius: 5px; cursor: pointer;">+ ADD (12-Min Express)</button>
    </div>
  `
    )
    .join("");

  modal.style.display = "flex";
}

// 4. Flipkart Play — Shoppable Celebrity & Tech Video Reels Modal
function openPlayReelsModal() {
  const modal = document.getElementById("fk-play-reels-modal");
  const grid = document.getElementById("fk-play-reels-grid");
  if (!modal || !grid) return;

  const reels = [
    {
      celebrity: "Deepika & Kiara Couture Reel",
      views: "1.4M Watching",
      title: "Festive Bridal & Silk Saree Lookbook",
      portrait: SWAPPABLE_CELEBRITY_BANNERS["celeb-banner-fashion"],
      productId: "prod-saree",
      price: "₹399 (Under ₹2,000)"
    },
    {
      celebrity: "SRK Flagship Tech Unboxing",
      views: "2.8M Watching",
      title: "OPPO Reno16c 5G & iPhone 17 Air Hands-On",
      portrait: SWAPPABLE_CELEBRITY_BANNERS["celeb-banner-mobiles"],
      productId: "prod-oppo-reno16c",
      price: "₹1,499 (Under ₹2,000)"
    },
    {
      celebrity: "Ranveer & Alia Creator Studio",
      views: "980K Watching",
      title: "Moto Buds+ Bose ANC & MacBook M4 Max",
      portrait: SWAPPABLE_CELEBRITY_BANNERS["celeb-banner-electronics"],
      productId: "prod-moto-tws-anc",
      price: "₹799 (Under ₹2,000)"
    }
  ];

  grid.innerHTML = reels
    .map(
      r => `
    <div style="background: #1e293b; border: 1px solid #334155; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column;">
      <div style="position: relative; height: 215px;">
        <img src="${r.portrait}" alt="${r.celebrity}" style="width: 100%; height: 100%; object-fit: cover; object-position: top center;">
        <span style="position: absolute; top: 8px; left: 8px; background: rgba(225, 29, 72, 0.92); color: white; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 999px;"><i class="fas fa-circle" style="font-size: 7px;"></i> ${r.views}</span>
        <div style="position: absolute; bottom: 0; inset-inline: 0; background: linear-gradient(transparent, rgba(15,23,42,0.95)); padding: 20px 10px 8px;">
          <div style="font-size: 10.5px; color: #fde047; font-weight: 800;">★ ${r.celebrity}</div>
          <div style="font-size: 13px; font-weight: 800; color: white;">${r.title}</div>
        </div>
      </div>
      <div style="padding: 10px; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
        <span style="font-size: 12px; font-weight: 800; color: #4ade80;">${r.price}</span>
        <button onclick="addToCart('${r.productId}', 1); document.getElementById('fk-play-reels-modal').style.display='none'; openProductDetailPage('${r.productId}');" style="background: #fb641b; color: white; border: none; padding: 6px 10px; font-size: 11px; font-weight: 800; border-radius: 5px; cursor: pointer;">Shop Look</button>
      </div>
    </div>
  `
    )
    .join("");

  modal.style.display = "flex";
}

// 5. Flipkart Travel — Flights & Getaways Booking Desk
function openTravelDeskModal() {
  const modal = document.getElementById("fk-travel-modal");
  if (!modal) return;
  modal.style.display = "flex";
}

function handleFlightSearchSubmit(e) {
  e.preventDefault();
  const fromCity = document.getElementById("flight-from").value;
  const toCity = document.getElementById("flight-to").value;
  const dateVal = document.getElementById("flight-date").value;
  const resultsEl = document.getElementById("flight-search-results");
  if (!resultsEl) return;

  resultsEl.innerHTML = `
    <div style="border: 1px solid #bbf7d0; background: #f0fdf4; padding: 12px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
      <div>
        <div style="font-size: 13px; font-weight: 800; color: #166534;"><i class="fas fa-plane"></i> IndiGo / Air India Express · Non-Stop</div>
        <div style="font-size: 12px; color: #15803d;">${fromCity} → ${toCity} · ${dateVal}</div>
        <div style="font-size: 11px; color: #475569;">Code <strong>FKFLY92</strong> Applied · Zero Convenience Fee + Free Meal</div>
      </div>
      <div style="text-align: right;">
        <div style="font-size: 18px; font-weight: 900; color: #15803d;">₹1,499</div>
        <button type="button" onclick="document.getElementById('fk-travel-modal').style.display='none'; openCategoryPage('Travel'); showToast('Flight fare locked! Browse Flipkart Travel Luggage deals at 90% Off.');" style="background: #2874f0; color: white; border: none; padding: 5px 12px; font-size: 11px; font-weight: 800; border-radius: 4px; cursor: pointer; margin-top: 4px;">Lock Fare &amp; Shop Luggage</button>
      </div>
    </div>
  `;
}

// 6. Live Celebrity Banner Image URL & Device Media Swapper
function getSavedBannerSlotOverrides() {
  try {
    return JSON.parse(localStorage.getItem("fk_swappable_banner_urls") || "{}");
  } catch (e) {
    return {};
  }
}

function applySavedBannerSlotUrls() {
  const overrides = getSavedBannerSlotOverrides();
  const merged = { ...SWAPPABLE_CELEBRITY_BANNERS };
  Object.entries(overrides).forEach(([k, val]) => {
    if (isValidImageSource(val)) {
      merged[k] = val;
    }
  });

  Object.entries(merged).forEach(([slotKey, url]) => {
    document.querySelectorAll(`[data-banner-slot="${slotKey}"], #${slotKey}`).forEach(imgEl => {
      if (imgEl && imgEl.tagName === "IMG" && isValidImageSource(url)) {
        imgEl.src = url;
      }
    });
  });
}

function openBannerSwapModal() {
  const modal = document.getElementById("fk-banner-swap-modal");
  if (!modal) return;
  populateCurrentBannerUrlInput();
  modal.style.display = "flex";
}

function populateCurrentBannerUrlInput() {
  const selectEl = document.getElementById("swap-banner-slot-select");
  const inputEl = document.getElementById("swap-banner-url-input");
  if (!selectEl || !inputEl) return;

  const slotKey = selectEl.value;
  const overrides = getSavedBannerSlotOverrides();
  const domImg = document.querySelector(`[data-banner-slot="${slotKey}"]`) || document.getElementById(slotKey);
  inputEl.value = overrides[slotKey] || (domImg && domImg.src) || SWAPPABLE_CELEBRITY_BANNERS[slotKey] || "";
}

function handleSwapBannerUrlSubmit(e) {
  e.preventDefault();
  const selectEl = document.getElementById("swap-banner-slot-select");
  const inputEl = document.getElementById("swap-banner-url-input");
  if (!selectEl || !inputEl || !inputEl.value.trim()) return;

  const slotKey = selectEl.value;
  const newUrl = inputEl.value.trim();

  const overrides = getSavedBannerSlotOverrides();
  overrides[slotKey] = newUrl;
  localStorage.setItem("fk_swappable_banner_urls", JSON.stringify(overrides));
  Store.syncToServer({ swappableBanners: overrides });

  // If updating a hero slide, also persist in Store.getBanners()
  if (slotKey.startsWith("hero-slide-")) {
    const slideIdx = parseInt(slotKey.replace("hero-slide-", ""), 10);
    const banners = Store.getBanners();
    if (banners[slideIdx]) {
      banners[slideIdx].image = newUrl;
      banners[slideIdx].isFullPoster = true;
      Store.saveBanners(banners);
      renderHeroBanners();
    }
  } else if (slotKey.startsWith("celeb-banner-")) {
    const campaigns = Store.getCelebrityCampaigns();
    const found = campaigns.find(c => c.slotKey === slotKey);
    if (found) {
      found.image = newUrl;
      found.isFullPoster = true;
      Store.saveCelebrityCampaigns(campaigns);
      renderCelebrityPromoBanners();
    }
  }

  applySavedBannerSlotUrls();
  renderAdminCampaignsTab();
  document.getElementById("fk-banner-swap-modal").style.display = "none";
  showToast(`Updated banner for "${slotKey}"!`);
}

function resetAllCelebrityBannerUrls() {
  localStorage.removeItem("fk_swappable_banner_urls");
  localStorage.removeItem("fk_banners_v7_poster");
  localStorage.removeItem("fk_celebrity_campaigns_v7");
  localStorage.removeItem("fk_banners_v8_all8");
  localStorage.removeItem("fk_celebrity_campaigns_v8_all8");
  Store.saveBanners(DEFAULT_BANNERS);
  Store.saveCelebrityCampaigns(DEFAULT_CELEBRITY_CAMPAIGNS);
  Store.syncToServer({ swappableBanners: {} });
  renderHeroBanners();
  renderCelebrityPromoBanners();
  renderHomepageSections();
  renderAdminCampaignsTab();
  applySavedBannerSlotUrls();
  populateCurrentBannerUrlInput();
  showToast("Restored all 8 uploaded Flipkart Banners & Posters!");
}

document.addEventListener("DOMContentLoaded", function () {
  // Never show password rotation warning
  const warnEl = document.getElementById("admin-password-warning");
  if (warnEl) warnEl.style.setProperty("display", "none", "important");

  // One-time migration v9: Purge all legacy banners so ONLY the 8 compressed uploaded banners stay
  if (localStorage.getItem("fk_all8_banners_migrated_v9") !== "true") {
    localStorage.removeItem("fk_swappable_banner_urls");
    localStorage.removeItem("fk_banners_v5_celeb");
    localStorage.removeItem("fk_banners_v6_celeb");
    localStorage.removeItem("fk_banners_v7_poster");
    localStorage.removeItem("fk_celebrity_campaigns_v5");
    localStorage.removeItem("fk_celebrity_campaigns_v6");
    localStorage.removeItem("fk_celebrity_campaigns_v7");
    localStorage.setItem("fk_banners_v8_all8", JSON.stringify(DEFAULT_BANNERS));
    localStorage.setItem("fk_celebrity_campaigns_v8_all8", JSON.stringify(DEFAULT_CELEBRITY_CAMPAIGNS));
    localStorage.setItem("fk_all8_banners_migrated_v9", "true");
    Store.syncToServer({
      banners: DEFAULT_BANNERS,
      celebrityCampaigns: DEFAULT_CELEBRITY_CAMPAIGNS,
      swappableBanners: {}
    });
  }

  // Clear any stale compare items on page load so Compare floating bar stays hidden on home until checked
  localStorage.removeItem("fk_compare");
  const trayEl = document.getElementById("compare-floating-tray");
  if (trayEl) trayEl.style.setProperty("display", "none", "important");

  // Hide Cart sticky bottom bar on initial Home load
  const stickyBottomBar = document.getElementById("cart-sticky-bottom-bar");
  if (stickyBottomBar) stickyBottomBar.style.display = "none";

  // Remove legacy pre-filled default addresses so the user starts with a blank slate
  localStorage.removeItem("fk_saved_addresses_v2");
  localStorage.removeItem("fk_selected_address_id_v2");
  const savedHolderName = localStorage.getItem("fk_registered_holder_name");
  if (savedHolderName && savedHolderName.trim().toLowerCase() === "js") {
    localStorage.removeItem("fk_registered_holder_name");
  }
  try {
    const rawUser = localStorage.getItem("fk_current_user");
    if (rawUser) {
      const parsedUser = JSON.parse(rawUser);
      if (parsedUser) {
        if (parsedUser.name && parsedUser.name.trim().toLowerCase() === "js") {
          parsedUser.name = "Priya Sharma";
        }
        if (
          parsedUser.email &&
          (parsedUser.email.includes("@flipkartplus.in") || parsedUser.email.toLowerCase().startsWith("js@"))
        ) {
          parsedUser.email = "priya.sharma@gmail.com";
        }
        if (Array.isArray(parsedUser.addresses)) {
          parsedUser.addresses = parsedUser.addresses.filter(
            a =>
              a &&
              a.id !== "addr-default-1" &&
              a.id !== "addr-default" &&
              a.addressLine !== "Flat 402, Sunshine Residency"
          );
        }
        localStorage.setItem("fk_current_user", JSON.stringify(parsedUser));
        currentCustomer = parsedUser;
      }
    }
  } catch (e) {}
  updateHeaderAuthUI();

  renderHeroBanners();
  renderCelebrityPromoBanners();
  applySavedBannerSlotUrls();

  // Upgrade any static product & brand images in index.html so zero duplicate Unsplash photos remain
  document.querySelectorAll("img").forEach((imgEl, idx) => {
    const src = imgEl.getAttribute("src") || "";
    if (src.includes("images.unsplash.com")) {
      const altText = imgEl.getAttribute("alt") || `Product ${idx + 1}`;
      const matched = Store.getProducts().find(
        p => p.name.toLowerCase() === altText.toLowerCase() || p.name.toLowerCase().includes(altText.toLowerCase())
      );
      if (matched && matched.image) {
        imgEl.src = matched.image;
      } else {
        imgEl.src = getAccurateProductStudioImage(
          {
            id: `static-card-${idx}-${altText}`,
            name: altText,
            brand: altText.split(/\s+/)[0] || "Flipkart",
            category: /iphone|samsung|oppo|vivo|pixel|motorola|oneplus|itel|nova/i.test(altText) ? "Mobiles" : "Electronics"
          },
          0
        );
      }
    }
  });

  // Hydrate persisted banners/campaigns from server if available
  fetch("/api/store/state")
    .then(r => (r.ok ? r.json() : null))
    .then(state => {
      if (!state) return;
      let changed = false;
      if (Array.isArray(state.banners) && state.banners.length > 0 && !localStorage.getItem("fk_banners_v8_all8")) {
        localStorage.setItem("fk_banners_v8_all8", JSON.stringify(state.banners));
        changed = true;
      }
      if (
        Array.isArray(state.celebrityCampaigns) &&
        state.celebrityCampaigns.length > 0 &&
        !localStorage.getItem("fk_celebrity_campaigns_v8_all8")
      ) {
        localStorage.setItem("fk_celebrity_campaigns_v8_all8", JSON.stringify(state.celebrityCampaigns));
        changed = true;
      }
      if (state.swappableBanners && Object.keys(state.swappableBanners).length > 0) {
        const localOverrides = getSavedBannerSlotOverrides();
        const merged = { ...state.swappableBanners, ...localOverrides };
        localStorage.setItem("fk_swappable_banner_urls", JSON.stringify(merged));
        changed = true;
      }
      if (changed) {
        renderHeroBanners();
        renderCelebrityPromoBanners();
        applySavedBannerSlotUrls();
      }
    })
    .catch(() => {});

  localStorage.removeItem("fk_header_address_label");
  const addrLabelEl = document.getElementById("header-address-label");
  if (addrLabelEl) {
    addrLabelEl.textContent = "Add Delivery Location";
  }
});

window.selectServiceTile = selectServiceTile;
window.selectHeaderCatTab = selectHeaderCatTab;
window.filterHomeFeedByCategory = filterHomeFeedByCategory;
window.openFullCategoriesDirectoryPage = openFullCategoriesDirectoryPage;
window.handleQRScannerClick = handleQRScannerClick;
window.switchBottomNav = switchBottomNav;
window.jumpToHeroSlide = jumpToHeroSlide;
window.filterGlobalReviews = filterGlobalReviews;
window.renderReviewsAcrossAllPages = renderReviewsAcrossAllPages;
window.voteReviewHelpful = voteReviewHelpful;
window.openQuickReviewModal = openQuickReviewModal;
window.handleQuickReviewSubmit = handleQuickReviewSubmit;
window.openDeliveryLocationModal = openDeliveryLocationModal;
window.selectHeaderSavedAddress = selectHeaderSavedAddress;
window.handleSetHeaderAddress = handleSetHeaderAddress;
window.openSmartExchangeModal = openSmartExchangeModal;
window.updateExchangeQuotePreview = updateExchangeQuotePreview;
window.handleApplySmartExchange = handleApplySmartExchange;
window.openEMICalculatorModal = openEMICalculatorModal;
window.renderEMIPlansTable = renderEMIPlansTable;
window.openMinutesExpressModal = openMinutesExpressModal;
window.openPlayReelsModal = openPlayReelsModal;
window.openTravelDeskModal = openTravelDeskModal;
window.handleFlightSearchSubmit = handleFlightSearchSubmit;
window.openBannerSwapModal = openBannerSwapModal;
window.populateCurrentBannerUrlInput = populateCurrentBannerUrlInput;
window.handleSwapBannerUrlSubmit = handleSwapBannerUrlSubmit;
window.resetAllCelebrityBannerUrls = resetAllCelebrityBannerUrls;
window.SWAPPABLE_CELEBRITY_BANNERS = SWAPPABLE_CELEBRITY_BANNERS;
window.openLoginPage = openLoginPage;
window.handleFullscreenRequestOTP = handleFullscreenRequestOTP;
window.setCartItemQuantity = setCartItemQuantity;
window.saveCartItemForLater = saveCartItemForLater;
window.moveSavedToCart = moveSavedToCart;
window.removeSavedForLater = removeSavedForLater;
window.applyAccountCoupon = applyAccountCoupon;
window.getAccountHolderName = getAccountHolderName;
window.handlePaymentModeChange = handlePaymentModeChange;
window.refreshCheckoutUpiQr = refreshCheckoutUpiQr;
window.simulateUpiPaymentSuccess = simulateUpiPaymentSuccess;
window.triggerPageSkeletonLoader = triggerPageSkeletonLoader;
window.openAddressPage = openAddressPage;
window.renderAddressPageCards = renderAddressPageCards;
window.selectSavedAddressCard = selectSavedAddressCard;
window.deleteSavedAddressCard = deleteSavedAddressCard;
window.openAddAddressForm = openAddAddressForm;
window.handleSaveNewAddressForm = handleSaveNewAddressForm;
window.proceedFromAddressToPayment = proceedFromAddressToPayment;
window.setSelectedAddressId = setSelectedAddressId;
window.loadMoreHomeInfiniteFeed = loadMoreHomeInfiniteFeed;
window.triggerVisualSearch = triggerVisualSearch;
window.switchPDPMainImageByIndex = switchPDPMainImageByIndex;
window.shareCurrentPDPProduct = shareCurrentPDPProduct;
window.moveWishlistItemToCart = moveWishlistItemToCart;
window.toggleListingViewMode = toggleListingViewMode;
window.applyQuickSort = applyQuickSort;
window.loadMoreSearchResults = loadMoreSearchResults;
window.createFlipkartMobileListRowHTML = createFlipkartMobileListRowHTML;
window.triggerQuickReplaceBanner = triggerQuickReplaceBanner;
window.handleQuickReplaceBannerFileSelected = handleQuickReplaceBannerFileSelected;
window.handleNewBannerFilePreview = handleNewBannerFilePreview;
window.updateBannerCategoryAdmin = updateBannerCategoryAdmin;
window.toggleBannerPosterModeAdmin = toggleBannerPosterModeAdmin;
window.renderCelebrityPromoBanners = renderCelebrityPromoBanners;

