import type { InsuranceType, Language, PriorityReason, TriageZone } from '../types/kiosk.ts';

export interface Translations {
  appName: string;
  hospitalSubtitle: string;
  stepLabels: {
    welcome: string;
    complaint: string;
    identity: string;
    vitals: string;
    result: string;
    ticket: string;
  };
  header: {
    themeLight: string;
    themeDark: string;
    reset: string;
    inactivityWarning: string;
    stayActive: string;
    secondsLeft: string;
  };
  welcome: {
    title: string;
    subtitle: string;
    chooseLanguage: string;
    startButton: string;
    privacyBadge: string;
    privacyDetail: string;
  };
  complaint: {
    title: string;
    subtitle: string;
    placeholder: string;
    voiceStart: string;
    voiceStop: string;
    voiceListening: string;
    voiceUnsupported: string;
    voiceError: string;
    samplesTitle: string;
    keyboardShow: string;
    keyboardHide: string;
    clearText: string;
    submitButton: string;
    submitting: string;
    backButton: string;
    emptyWarning: string;
  };
  identity: {
    title: string;
    subtitle: string;
    chipTitle: string;
    chipSubtitle: string;
    chipScanButton: string;
    chipScanning: string;
    chipDemoHint: string;
    manualTitle: string;
    placeholder: string;
    digitsProgress: string;
    validMessage: string;
    invalidLength: string;
    invalidZeroStart: string;
    invalidChecksum: string;
    verifySystemButton: string;
    verifyingSystem: string;
    systemVerifiedTitle: string;
    ageLabel: string;
    yearsUnit: string;
    genderLabel: string;
    genderMale: string;
    genderFemale: string;
    priorityLabel: string;
    priorityYes: string;
    priorityNo: string;
    chronicLabel: string;
    insuranceLabel: string;
    insuranceOptions: Record<InsuranceType, string>;
    backspace: string;
    clear: string;
    continueButton: string;
    backButton: string;
    privacyNote: string;
  };
  vitals: {
    title: string;
    subtitle: string;
    thermometerTitle: string;
    thermometerHint: string;
    measureTempButton: string;
    measuringTemp: string;
    demoTempLabel: string;
    demoNormal: string;
    demoElevated: string;
    demoHigh: string;
    measuredTempTitle: string;
    tempNormalLabel: string;
    tempElevatedLabel: string;
    tempHighLabel: string;
    pulseSectionTitle: string;
    pulseNurseRequired: string;
    pulseNurseOptional: string;
    measurePulseButton: string;
    measuringPulse: string;
    pulseDemoNormal: string;
    pulseDemoHigh: string;
    measuredPulseLabel: string;
    continueButton: string;
    backButton: string;
  };
  result: {
    emergencyTitle: string;
    emergencyAction: string;
    emergencyInstruction: string;
    emergencyStoppedNote: string;
    clinicsTitle: string;
    clinicsSubtitle: string;
    selectClinicButton: string;
    doctorLabel: string;
    roomLabel: string;
    priorityBanner: string;
    zoneLabels: Record<TriageZone, string>;
    uncertainTitle: string;
    uncertainMessage: string;
    uncertainHint: string;
    retryComplaint: string;
    disclaimer: string;
    backButton: string;
    restartButton: string;
  };
  ticket: {
    title: string;
    subtitle: string;
    queueNumberLabel: string;
    priorityBadge: string;
    normalBadge: string;
    doctorLabel: string;
    roomLabel: string;
    complaintLabel: string;
    temperatureLabel: string;
    pulseLabel: string;
    pulseNurseNote: string;
    ageGenderLabel: string;
    tcLabel: string;
    insuranceLabel: string;
    dateTimeLabel: string;
    deskNote: string;
    printButton: string;
    newPatientButton: string;
  };
  priorityReasons: Record<PriorityReason, string>;
  keyboard: {
    space: string;
    backspace: string;
    clear: string;
    shift: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  tr: {
    appName: 'Acil Servis Rehberi',
    hospitalSubtitle: 'Diyarbakır Acil Giriş Kiosku · Triyaj ve Doktor Yönlendirme',
    stepLabels: {
      welcome: 'Dil',
      complaint: 'Şikayet',
      identity: 'Çip / Kimlik',
      vitals: 'Ateş & Nabız',
      result: 'Doktor Seçimi',
      ticket: 'Kare Fiş',
    },
    header: {
      themeLight: 'Açık Tema',
      themeDark: 'Koyu Tema',
      reset: 'Başa Dön',
      inactivityWarning: 'İşlem yapılmazsa ekran temizlenip başa dönülecektir:',
      stayActive: 'Devam Ediyorum',
      secondsLeft: 'sn',
    },
    welcome: {
      title: 'Acil Servise Hoş Geldiniz',
      subtitle:
        'Şikayetinizi anlatın, kimliğinizi çipe okutun, ateşinizi ölçün ve size uygun acil doktoru için büyük kare sıra fişinizi alın.',
      chooseLanguage: 'Lütfen Dilinizi Seçin',
      startButton: 'Başla',
      privacyBadge: 'Bilgileriniz kaydedilmez',
      privacyDetail:
        'T.C. kimlik ve sağlık verileriniz cihazda tutulmaz, işlem bitince veya 60 saniye sonunda otomatik silinir.',
    },
    complaint: {
      title: 'Şikayetinizi Not Edin',
      subtitle:
        'Acil servise geliş sebebinizi sesle (Türkçe/Arapça), dokunmatik klavyeyle veya hazır butonlarla anlatın. Bu not fişinizde yazacaktır.',
      placeholder: 'Örnek: Yüksek ateşim var, başım dönüyor, karnım ağrıyor...',
      voiceStart: 'Sesli Anlat',
      voiceStop: 'Dinlemeyi Durdur',
      voiceListening: 'Dinleniyor, lütfen konuşun...',
      voiceUnsupported:
        'Bu tarayıcıda ses tanıma desteklenmiyor. Yazı veya hazır butonları kullanabilirsiniz.',
      voiceError: 'Ses alınamadı. Lütfen tekrar deneyin veya yazılı giriş yapın.',
      samplesTitle: 'Hazır Örnek Şikayetler',
      keyboardShow: 'Klavyeyi Aç',
      keyboardHide: 'Klavyeyi Kapat',
      clearText: 'Temizle',
      submitButton: 'Kimlik Doğrulamaya Geç',
      submitting: 'Kontrol ediliyor...',
      backButton: 'Geri',
      emptyWarning: 'Lütfen şikayetinizi yazın, sesle anlatın veya hazır örneklerden birini seçin.',
    },
    identity: {
      title: 'Kimlik Çip Okuma ve Sistem Doğrulama',
      subtitle:
        'Yeni kimlik kartınızı çip okuyucuya yaklaştırın veya büyük tuşlarla 11 haneli T.C. numaranızı girin. Yaş ve öncelik durumu hastane sisteminden çekilir.',
      chipTitle: '1. Yöntem: T.C. Kimlik Çip Okuyucu',
      chipSubtitle: 'Kimlik kartınızı kiosk altındaki çipli okuyucu alana yerleştirin.',
      chipScanButton: 'Kimlik Kartını Çipe Okut',
      chipScanning: 'Çip okunuyor ve sistemden doğrulanıyor...',
      chipDemoHint: 'Sistem testi için örnek çip kart profilleri:',
      manualTitle: '2. Yöntem: Manuel T.C. Kimlik Numarası Girişi',
      placeholder: '11 haneli T.C. Kimlik No',
      digitsProgress: 'hane girildi',
      validMessage: 'T.C. kimlik numarası doğrulandı',
      invalidLength: 'Lütfen 11 haneli numaranın tamamını girin.',
      invalidZeroStart: 'T.C. kimlik numarasının ilk hanesi 0 olamaz.',
      invalidChecksum: 'Geçersiz T.C. kimlik numarası. Lütfen rakamları kontrol edin.',
      verifySystemButton: 'Sistemden Doğrula ve Bilgileri Çek',
      verifyingSystem: 'Hastane sisteminden bilgiler çekiliyor...',
      systemVerifiedTitle: 'Hastane Sisteminden Çekilen Bilgiler',
      ageLabel: 'Yaş',
      yearsUnit: 'yaş',
      genderLabel: 'Cinsiyet',
      genderMale: 'Erkek',
      genderFemale: 'Kadın',
      priorityLabel: 'Öncelik Durumu',
      priorityYes: 'ÖNCELİKLİ HASTA',
      priorityNo: 'Normal Sıra',
      chronicLabel: 'Sistem Notu',
      insuranceLabel: 'Güvence (Sistemden / Seçim)',
      insuranceOptions: {
        sgk: 'SGK',
        private: 'Özel Sigorta',
        none: 'Yok',
      },
      backspace: 'Sil',
      clear: 'Temizle',
      continueButton: 'Ateş Ölçümüne Geç',
      backButton: 'Geri',
      privacyNote: 'Kimlik bilgileriniz yalnızca bu oturumda bellekte tutulur, fişte maskelenir.',
    },
    vitals: {
      title: 'Ateş Ölçer ve Nabız Kontrolü',
      subtitle:
        'Kiosk üzerindeki kızılötesi ateş ölçere alnınızı yaklaştırıp ölçüm başlatın. Gerekirse hemşireden nabız ölçümü istenecektir.',
      thermometerTitle: 'Temassız Ateş Ölçer',
      thermometerHint: 'Alnınızı sensörün 3–5 cm önüne tutun ve aşağıdaki butona basın.',
      measureTempButton: 'Ateş Ölçümü Başlat',
      measuringTemp: 'Ateş ölçülüyor...',
      demoTempLabel: 'Sensör Test Simülasyonu:',
      demoNormal: 'Normal (36.6°C)',
      demoElevated: 'Hafif Ateş (37.9°C)',
      demoHigh: 'Yüksek Ateş (39.1°C)',
      measuredTempTitle: 'Ölçülen Ateşiniz',
      tempNormalLabel: 'Normal Vücut Isısı',
      tempElevatedLabel: 'Hafif Ateş Tespit Edildi',
      tempHighLabel: 'Yüksek Ateş — Öncelikli Değerlendirme!',
      pulseSectionTitle: 'Nabız Kontrolü',
      pulseNurseRequired:
        'Şikayetiniz veya ateşiniz nedeniyle NABIZ ÖLÇÜMÜ GEREKİYOR. Lütfen triyaj hemşiresinden nabzınızı ölçmesini isteyin.',
      pulseNurseOptional:
        'Acil nabız zorunluluğu görülmedi; ancak kendinizi halsiz hissediyorsanız hemşireden nabzınızı ölçmesini isteyebilirsiniz.',
      measurePulseButton: 'Kiosk Sensörüyle Nabız Ölç (Opsiyonel)',
      measuringPulse: 'Nabız ölçülüyor...',
      pulseDemoNormal: 'Normal Nabız (78)',
      pulseDemoHigh: 'Yüksek Nabız (114)',
      measuredPulseLabel: 'Ölçülen Nabız',
      continueButton: 'Doktor Yönlendirmesini Gör',
      backButton: 'Geri',
    },
    result: {
      emergencyTitle: 'KIRMIZI ALAN · ACİL DURUM UYARISI',
      emergencyAction: "Hemen 112'yi arayın veya Kırmızı Alana geçin",
      emergencyInstruction:
        'Belirttiğiniz şikayet hayati acil müdahale gerektirebilir. Lütfen vakit kaybetmeden 112 Acil Yardımı arayın ya da doğrudan Acil Kırmızı Alan triyaj hemşiresine başvurun.',
      emergencyStoppedNote: 'Güvenliğiniz için standart sıra kaydı durdurulmuştur.',
      clinicsTitle: 'Size Uygun Acil Doktor ve Muayene Alanı',
      clinicsSubtitle: 'Büyük kare sıra fişini kesmek için yönlendirilen acil birime dokunun.',
      selectClinicButton: 'Bu Doktora Fiş Kes',
      doctorLabel: 'Hekim',
      roomLabel: 'Muayene Odası',
      priorityBanner: 'ÖNCELİKLİ HASTA OLARAK İŞARETLENDİNİZ',
      zoneLabels: {
        green: 'Yeşil Alan',
        yellow: 'Sarı Alan',
        red: 'Kırmızı Alan',
      },
      uncertainTitle: 'Otomatik Yönlendirme Yapılamadı',
      uncertainMessage: 'Şikayetinizi anlayamadık, danışmaya veya triyaj hemşiresine sorun',
      uncertainHint:
        'Yanlış muayene odasına yönlendirmemek için lütfen şikayetinizi düzenleyin veya Acil Triyaj Hemşiresine söyleyin.',
      retryComplaint: 'Şikayeti Düzenle',
      disclaimer: "Bu bir teşhis değildir, yalnızca yönlendirmedir. Şikayetiniz ağırlaşırsa hemen 112'yi arayın.",
      backButton: 'Geri',
      restartButton: 'Başa Dön',
    },
    ticket: {
      title: 'ACİL YÖNLENDİRME FİŞİ',
      subtitle: 'Büyük kare fişinizi yazdırıp doktor odasına ve triyaj hemşiresine gösterin.',
      queueNumberLabel: 'Acil Sıra No',
      priorityBadge: 'ÖNCELİKLİ HASTA',
      normalBadge: 'STANDART SIRA',
      doctorLabel: 'Yönlendirilen Doktor',
      roomLabel: 'Muayene Odası',
      complaintLabel: 'Hastanın Sorunları / Şikayeti',
      temperatureLabel: 'Ölçülen Ateş',
      pulseLabel: 'Nabız',
      pulseNurseNote: 'Hemşire tarafından nabız ölçülmeli',
      ageGenderLabel: 'Yaş / Cinsiyet',
      tcLabel: 'T.C. Kimlik No',
      insuranceLabel: 'Güvence',
      dateTimeLabel: 'Tarih · Saat',
      deskNote:
        'Bu fişi triyaj hemşiresine ve yönlendirilen acil doktor odasına gösterin. Kayıt ve SGK provizyonu hastane personeli tarafından tamamlanır.',
      printButton: 'Büyük Kare Fişi Yazdır',
      newPatientButton: 'Yeni Hasta / Başa Dön',
    },
    priorityReasons: {
      none: 'Standart',
      elderly_65_plus: '65+ Yaş Önceliği',
      child_under_7: 'Çocuk Hasta Önceliği',
      pregnant: 'Gebelik Önceliği',
      disability: 'Engelli Hasta Önceliği',
      high_fever: 'Yüksek Ateş Önceliği',
      veteran_relative: 'Gazi / Şehit Yakını',
    },
    keyboard: {
      space: 'Boşluk',
      backspace: 'Sil',
      clear: 'Temizle',
      shift: 'Büyük/Küçük',
      close: 'Klavyeyi Kapat',
    },
  },
  ku: {
    appName: 'Rêberê Beşa Lezgîn',
    hospitalSubtitle: 'Kîoska Beşa Lezgîn a Amedê · Trîyaj û Rêberiya Bijîşkan',
    stepLabels: {
      welcome: 'Ziman',
      complaint: 'Gilî',
      identity: 'Çîp / Nasname',
      vitals: 'Ta & Nebiz',
      result: 'Bijîşk',
      ticket: 'Bilêta Çargoşe',
    },
    header: {
      themeLight: 'Rûyê Ronî',
      themeDark: 'Rûyê Tarî',
      reset: 'Vegere Serî',
      inactivityWarning: 'Heke hûn tiştekî nekin, ekran dê paqij bibe û vegere serî:',
      stayActive: 'Ez Berdewam Dikim',
      secondsLeft: 'çirke',
    },
    welcome: {
      title: 'Hûn Bi Xêr Hatin Beşa Lezgîn',
      subtitle:
        'Giliyê xwe binivîsin, nasnameya xwe bi çîpê bixwînin, taya xwe bipîvin û ji bo bijîşkê lezgîn bilêta xwe ya çargoşe bigirin.',
      chooseLanguage: 'Ji kerema xwe zimanê xwe hilbijêrin',
      startButton: 'Dest Pê Bike',
      privacyBadge: 'Agahiyên we nayên tomarkirin',
      privacyDetail:
        'Hejmara nasnameya we û agahiyên tenduristiyê nayên hilanîn, piştî qedandinê an piştî 60 çirkeyan tên jêbirin.',
    },
    complaint: {
      title: 'Giliyê Xwe Binivîsin',
      subtitle:
        'Sedema hatina xwe ya beşa lezgîn bi klavyeya li ser ekranê binivîsin an ji mînakan hilbijêrin. Ev dê li ser bilêta we were nivîsandin.',
      placeholder: 'Mînak: Taya min bilind e, serê min gêj dibe...',
      voiceStart: 'Bi Deng Bêje',
      voiceStop: 'Guhdarî Rawestîne',
      voiceListening: 'Guhdarî dike...',
      voiceUnsupported: 'Nasîna deng li vir nayê piştgirîkirin.',
      voiceError: 'Deng nehat girtin.',
      samplesTitle: 'Giliyên Mînak ên Amade',
      keyboardShow: 'Klavyeyê Veke',
      keyboardHide: 'Klavyeyê Bigire',
      clearText: 'Paqij Bike',
      submitButton: 'Biçe Nasnameyê',
      submitting: 'Tê kontrolkirin...',
      backButton: 'Paşve',
      emptyWarning: 'Ji kerema xwe giliyê xwe binivîsin an jî ji mînakan yekê hilbijêrin.',
    },
    identity: {
      title: 'Xwendina Çîpa Nasnameyê û Piştrastkirin',
      subtitle:
        'Karta xwe ya nasnameyê nêzîkî xwendevanê çîpê bikin an bi bişkojan 11 reqeman binivîsin. Temen û rewşa pêşîniyê ji pergala nexweşxaneyê tê kişandin.',
      chipTitle: 'Rêya 1: Xwendevanê Çîpa Nasnameyê',
      chipSubtitle: 'Karta xwe deynin ser qada xwendina çîpê.',
      chipScanButton: 'Karta Nasnameyê bi Çîpê Bixwîne',
      chipScanning: 'Çîp tê xwendin û ji pergalê tê piştrastkirin...',
      chipDemoHint: 'Ji bo ceribandinê kartên çîpê yên mînak:',
      manualTitle: 'Rêya 2: Nivîsandina Hejmara T.C. bi Destan',
      placeholder: 'Hejmara Nasnameya T.C. ya 11 reqemî',
      digitsProgress: 'reqem hat nivîsandin',
      validMessage: 'Hejmara nasnameyê hat piştrastkirin',
      invalidLength: 'Ji kerema xwe hemû 11 reqeman binivîsin.',
      invalidZeroStart: 'Reqema yekem nikare bibe 0.',
      invalidChecksum: 'Hejmara nasnameyê çewt e. Ji kerema xwe kontrol bikin.',
      verifySystemButton: 'Ji Pergalê Piştrast Bike û Agahiyan Bikişîne',
      verifyingSystem: 'Agahî ji pergala nexweşxaneyê tên kişandin...',
      systemVerifiedTitle: 'Agahiyên ji Pergala Nexweşxaneyê',
      ageLabel: 'Temen',
      yearsUnit: 'salî',
      genderLabel: 'Zayend',
      genderMale: 'Mêr',
      genderFemale: 'Jin',
      priorityLabel: 'Rewşa Pêşîniyê',
      priorityYes: 'NEXWEŞÊ PÊŞÎN',
      priorityNo: 'Dora Asayî',
      chronicLabel: 'Nîşeya Pergalê',
      insuranceLabel: 'Sîgorta',
      insuranceOptions: {
        sgk: 'SGK',
        private: 'Sîgortaya Taybet',
        none: 'Tuneye',
      },
      backspace: 'Jê Bibe',
      clear: 'Paqij Bike',
      continueButton: 'Biçe Pîvandina Tayê',
      backButton: 'Paşve',
      privacyNote: 'Agahiyên we tenê di bîra demkî de dimînin û li ser bilêtê tên veşartin.',
    },
    vitals: {
      title: 'Pîvandina Tayê û Kontrola Nebizê',
      subtitle:
        'Eniya xwe nêzîkî amûra pîvandina tayê bikin û dest pê bikin. Heke pêwîst be dê pîvandina nebizê ji hemşîreyê were xwestin.',
      thermometerTitle: 'Amûra Pîvandina Tayê',
      thermometerHint: 'Eniya xwe 3–5 cm li ber sansorê bigirin û pêl bişkojê bikin.',
      measureTempButton: 'Pîvandina Tayê Dest Pê Bike',
      measuringTemp: 'Ta tê pîvandin...',
      demoTempLabel: 'Ceribandina Sansorê:',
      demoNormal: 'Asayî (36.6°C)',
      demoElevated: 'Taya Sivik (37.9°C)',
      demoHigh: 'Taya Bilind (39.1°C)',
      measuredTempTitle: 'Taya We ya Hatî Pîvandin',
      tempNormalLabel: 'Germahiya Laş Asayî ye',
      tempElevatedLabel: 'Taya Sivik Hat Dîtin',
      tempHighLabel: 'Taya Bilind — Nirxandina Pêşîn!',
      pulseSectionTitle: 'Kontrola Nebizê',
      pulseNurseRequired:
        'Ji ber giliyê we an taya we PÎVANDINA NEBIZÊ PÊWÎST E. Ji kerema xwe ji hemşîreya trîyajê bixwazin ku nebizê we bipîve.',
      pulseNurseOptional:
        'Pêwîstiya lezgîn a nebizê nehat dîtin; lê heke hûn xwe bêhal hîs dikin dikarin ji hemşîreyê bixwazin.',
      measurePulseButton: 'Nebizê bi Sansorê Bipîve (Vebijarkî)',
      measuringPulse: 'Nebiz tê pîvandin...',
      pulseDemoNormal: 'Nebiza Asayî (78)',
      pulseDemoHigh: 'Nebiza Bilind (114)',
      measuredPulseLabel: 'Nebiza Hatî Pîvandin',
      continueButton: 'Rêberiya Bijîşk Bibîne',
      backButton: 'Paşve',
    },
    result: {
      emergencyTitle: 'QADA SOR · HIŞYARIYA LEZGÎN',
      emergencyAction: 'Tavilê telefonî 112 bikin an biçin Qada Sor',
      emergencyInstruction:
        'Nîşaneyên we dikarin pêwîstiya mudaxeleya jiyanî ya lezgîn hebe. Bêyî derengmayînê telefonî 112 bikin an rasterast biçin Qada Sor a Trîyajê.',
      emergencyStoppedNote: 'Ji bo ewlehiya we qeyda dora asayî hat rawestandin.',
      clinicsTitle: 'Bijîşk û Odeya Lezgîn a Guncaw',
      clinicsSubtitle: 'Ji bo birîna bilêta xwe ya çargoşe li ser beşa guncaw bitikînin.',
      selectClinicButton: 'Bilêtê ji Bo Vî Bijîşkî Bire',
      doctorLabel: 'Bijîşk',
      roomLabel: 'Odeya Muayeneyê',
      priorityBanner: 'HÛN WEK NEXWEŞÊ PÊŞÎN HATIN NÎŞANKIRIN',
      zoneLabels: {
        green: 'Qada Kesk',
        yellow: 'Qada Zer',
        red: 'Qada Sor',
      },
      uncertainTitle: 'Rêberî Nehat Kirin',
      uncertainMessage: 'Me giliyê we fêm nekir, ji şêwirmendî an hemşîreyê bipirsin',
      uncertainHint:
        'Ji kerema xwe giliyê xwe biguherînin an ji hemşîreya trîyajê re bêjin.',
      retryComplaint: 'Giliyê Biguherîne',
      disclaimer: 'Ev ne teşhîs e, tenê rêberî ye. Heke rewşa we giran bibe tavilê telefonî 112 bikin.',
      backButton: 'Paşve',
      restartButton: 'Vegere Serî',
    },
    ticket: {
      title: 'BILÊTA RÊBERIYA LEZGÎN',
      subtitle: 'Bilêta xwe ya çargoşe çap bikin û nîşanî bijîşk û hemşîreyê bidin.',
      queueNumberLabel: 'Hejmara Dorê',
      priorityBadge: 'NEXWEŞÊ PÊŞÎN',
      normalBadge: 'DORA ASAYÎ',
      doctorLabel: 'Bijîşkê Rêberkirî',
      roomLabel: 'Odeya Muayeneyê',
      complaintLabel: 'Gilî û Pirsgirêkên Nexweş',
      temperatureLabel: 'Taya Pîvandî',
      pulseLabel: 'Nebiz',
      pulseNurseNote: 'Divê hemşîre nebizê bipîve',
      ageGenderLabel: 'Temen / Zayend',
      tcLabel: 'Nasnameya T.C.',
      insuranceLabel: 'Sîgorta',
      dateTimeLabel: 'Dîrok · Demjimêr',
      deskNote:
        'Vê bilêtê nîşanî hemşîreya trîyajê û odeya bijîşkê lezgîn bidin. Qeyd û provîzyona SGK ji aliyê karmendan ve tê temamkirin.',
      printButton: 'Bilêta Çargoşe Çap Bike',
      newPatientButton: 'Nexweşê Nû / Vegere Serî',
    },
    priorityReasons: {
      none: 'Asayî',
      elderly_65_plus: 'Pêşîniya 65+ Salî',
      child_under_7: 'Pêşîniya Zarokan',
      pregnant: 'Pêşîniya Ducaniyê',
      disability: 'Pêşîniya Astengdaran',
      high_fever: 'Pêşîniya Taya Bilind',
      veteran_relative: 'Malbata Şehîd / Xazî',
    },
    keyboard: {
      space: 'Valahî',
      backspace: 'Jê Bibe',
      clear: 'Paqij Bike',
      shift: 'Girdek/Hûrdek',
      close: 'Klavyeyê Bigire',
    },
  },
  ar: {
    appName: 'دليل قسم الطوارئ',
    hospitalSubtitle: 'جهاز استقبال وفرز الطوارئ — ديار بكر',
    stepLabels: {
      welcome: 'اللغة',
      complaint: 'الشكوى',
      identity: 'الشريحة / الهوية',
      vitals: 'الحرارة والنبض',
      result: 'الطبيب',
      ticket: 'التذكرة المربعة',
    },
    header: {
      themeLight: 'الوضع النهاري',
      themeDark: 'الوضع الليلي',
      reset: 'العودة للبداية',
      inactivityWarning: 'سيتم مسح الشاشة والعودة للبداية عند عدم التفاعل خلال:',
      stayActive: 'أريد المتابعة',
      secondsLeft: 'ثانية',
    },
    welcome: {
      title: 'أهلاً بكم في قسم الطوارئ',
      subtitle:
        'اكتب شكواك، امسح بطاقة الهوية بالشريحة، قِس حرارتك، واحصل على تذكرة مربعة كبيرة تتضمن توجيه الطبيب.',
      chooseLanguage: 'يرجى اختيار اللغة',
      startButton: 'ابدأ',
      privacyBadge: 'لا يتم حفظ معلوماتك',
      privacyDetail:
        'لا يتم تخزين رقم الهوية أو البيانات الصحية على الجهاز، وتُحذف فوراً بعد الانتهاء أو بعد 60 ثانية.',
    },
    complaint: {
      title: 'سجّل شكواك الصحية',
      subtitle:
        'اشرح سبب قدومك للطوارئ بالصوت أو لوحة المفاتيح أو الأزرار الجاهزة. ستُطبع هذه الملاحظة على تذكرتك.',
      placeholder: 'مثال: لدي حرارة مرتفعة، دوخة، أو ألم في البطن...',
      voiceStart: 'التحدث بالصوت',
      voiceStop: 'إيقاف الاستماع',
      voiceListening: 'جاري الاستماع، تفضل بالكلام...',
      voiceUnsupported:
        'التعرف الصوتي غير مدعوم في هذا المتصفح. يمكنك استخدام الكتابة أو الأزرار الجاهزة.',
      voiceError: 'تعذر التقاط الصوت. يرجى المحاولة مرة أخرى أو الكتابة.',
      samplesTitle: 'أمثلة شكاوى جاهزة',
      keyboardShow: 'إظهار لوحة المفاتيح',
      keyboardHide: 'إخفاء لوحة المفاتيح',
      clearText: 'مسح النص',
      submitButton: 'الانتقال لقراءة الهوية',
      submitting: 'جاري الفحص...',
      backButton: 'رجوع',
      emptyWarning: 'يرجى كتابة شكواك أو التحدث بالصوت أو اختيار أحد الأمثلة الجاهزة.',
    },
    identity: {
      title: 'قراءة شريحة الهوية والتحقق من النظام',
      subtitle:
        'مرّر بطاقة الهوية على قارئ الشريحة أو أدخل الأرقام الـ 11 يدوياً. يتم جلب العمر وحالة الأولوية من نظام المستشفى.',
      chipTitle: 'الطريقة 1: قارئ شريحة الهوية (T.C.)',
      chipSubtitle: 'ضع بطاقة الهوية على قارئ الشريحة أسفل الشاشة.',
      chipScanButton: 'قراءة البطاقة عبر الشريحة',
      chipScanning: 'جاري قراءة الشريحة والتحقق من النظام...',
      chipDemoHint: 'بطاقات شريحة تجريبية لاختبار النظام:',
      manualTitle: 'الطريقة 2: إدخال رقم الهوية يدوياً',
      placeholder: 'رقم الهوية (11 خانة)',
      digitsProgress: 'خانة مدخلة',
      validMessage: 'تم التحقق من صحة رقم الهوية',
      invalidLength: 'يرجى إدخال جميع الخانات الـ 11.',
      invalidZeroStart: 'لا يمكن أن يبدأ رقم الهوية بالرقم 0.',
      invalidChecksum: 'رقم الهوية غير صحيح. يرجى مراجعة الأرقام.',
      verifySystemButton: 'التحقق وجلب البيانات من النظام',
      verifyingSystem: 'جاري جلب البيانات من نظام المستشفى...',
      systemVerifiedTitle: 'البيانات المسحوبة من نظام المستشفى',
      ageLabel: 'العمر',
      yearsUnit: 'سنة',
      genderLabel: 'الجنس',
      genderMale: 'ذكر',
      genderFemale: 'أنثى',
      priorityLabel: 'حالة الأولوية',
      priorityYes: 'مريض ذو أولوية',
      priorityNo: 'دور عادي',
      chronicLabel: 'ملاحظة النظام',
      insuranceLabel: 'التأمين الصحي',
      insuranceOptions: {
        sgk: 'SGK (الضمان)',
        private: 'تأمين خاص',
        none: 'لا يوجد',
      },
      backspace: 'حذف',
      clear: 'مسح',
      continueButton: 'الانتقال لقياس الحرارة',
      backButton: 'رجوع',
      privacyNote: 'تبقى بياناتك في الذاكرة المؤقتة فقط ويتم إخفاء رقم الهوية على التذكرة.',
    },
    vitals: {
      title: 'قياس الحرارة وفحص النبض',
      subtitle:
        'قرّب جبهتك من مقياس الحرارة بالأشعة تحت الحمراء وابدأ القياس. سيتم تنبيهك إذا لزم قياس النبض عند الممرضة.',
      thermometerTitle: 'مقياس الحرارة اللاتلامسي',
      thermometerHint: 'ضع جبهتك على بعد 3–5 سم أمام الحساس ثم اضغط الزر أدناه.',
      measureTempButton: 'بدء قياس الحرارة',
      measuringTemp: 'جاري قياس الحرارة...',
      demoTempLabel: 'محاكاة اختبار الحساس:',
      demoNormal: 'طبيعية (36.6°C)',
      demoElevated: 'حرارة خفيفة (37.9°C)',
      demoHigh: 'حرارة مرتفعة (39.1°C)',
      measuredTempTitle: 'درجة حرارتك المقاسة',
      tempNormalLabel: 'درجة حرارة الجسم طبيعية',
      tempElevatedLabel: 'تم رصد ارتفاع طفيف في الحرارة',
      tempHighLabel: 'حرارة مرتفعة — تقييم ذو أولوية!',
      pulseSectionTitle: 'فحص النبض',
      pulseNurseRequired:
        'بسبب شكواك أو درجة حرارتك، يلزم قياس النبض. يرجى الطلب من ممرضة الفرز قياس نبضك.',
      pulseNurseOptional:
        'لا يوجد إلزام عاجل لقياس النبض، ولكن إذا شعرت بدوخة أو تعب اطلب من الممرضة قياسه.',
      measurePulseButton: 'قياس النبض بحساس الجهاز (اختياري)',
      measuringPulse: 'جاري قياس النبض...',
      pulseDemoNormal: 'نبض طبيعي (78)',
      pulseDemoHigh: 'نبض مرتفع (114)',
      measuredPulseLabel: 'النبض المقاس',
      continueButton: 'عرض توجيه الطبيب',
      backButton: 'رجوع',
    },
    result: {
      emergencyTitle: 'المنطقة الحمراء · تنبيه طارئ',
      emergencyAction: 'اتصل بالرقم 112 فوراً أو توجه للمنطقة الحمراء',
      emergencyInstruction:
        'الأعراض المذكورة قد تتطلب تدخلاً إسعافياً فورياً. يرجى الاتصال بالإسعاف 112 أو التوجه مباشرة إلى ممرضة الفرز في المنطقة الحمراء.',
      emergencyStoppedNote: 'تم إيقاف التسجيل الاعتيادي حفاظاً على سلامتك.',
      clinicsTitle: 'الطبيب وغرفة الطوارئ المناسبة',
      clinicsSubtitle: 'اضغط على الوحدة الموصى بها لطباعة تذكرتك المربعة الكبيرة.',
      selectClinicButton: 'إصدار تذكرة لهذا الطبيب',
      doctorLabel: 'الطبيب',
      roomLabel: 'غرفة الفحص',
      priorityBanner: 'تم تصنيفك كمريض ذي أولوية',
      zoneLabels: {
        green: 'المنطقة الخضراء',
        yellow: 'المنطقة الصفراء',
        red: 'المنطقة الحمراء',
      },
      uncertainTitle: 'تعذر التوجيه التلقائي',
      uncertainMessage: 'لم نفهم شكواك، يرجى سؤال الاستعلامات أو ممرضة الفرز',
      uncertainHint:
        'لتجنب التوجيه الخاطئ، يرجى تعديل الشكوى أو التوجه مباشرة لممرضة فرز الطوارئ.',
      retryComplaint: 'تعديل الشكوى',
      disclaimer: 'هذا ليس تشخيصاً طبياً، بل توجيه إرشادي فقط. إذا ساءت حالتك اتصل بالرقم 112 فوراً.',
      backButton: 'رجوع',
      restartButton: 'العودة للبداية',
    },
    ticket: {
      title: 'تذكرة توجيه الطوارئ',
      subtitle: 'اطبع تذكرتك المربعة الكبيرة وأبرزها لممرضة الفرز وغرفة الطبيب.',
      queueNumberLabel: 'رقم الدور',
      priorityBadge: 'مريض ذو أولوية',
      normalBadge: 'دور اعتيادي',
      doctorLabel: 'الطبيب الموجه إليه',
      roomLabel: 'غرفة الفحص',
      complaintLabel: 'مشاكل وشكوى المريض',
      temperatureLabel: 'الحرارة المقاسة',
      pulseLabel: 'النبض',
      pulseNurseNote: 'يجب قياس النبض عند الممرضة',
      ageGenderLabel: 'العمر / الجنس',
      tcLabel: 'رقم الهوية',
      insuranceLabel: 'التأمين الصحي',
      dateTimeLabel: 'التاريخ · الوقت',
      deskNote:
        'أبرز هذه التذكرة لممرضة الفرز وغرفة طبيب الطوارئ. يتم إتمام التسجيل وموافقة SGK من قبل موظفي المستشفى.',
      printButton: 'طباعة التذكرة المربعة',
      newPatientButton: 'مريض جديد / العودة للبداية',
    },
    priorityReasons: {
      none: 'اعتيادي',
      elderly_65_plus: 'أولوية كبار السن (+65)',
      child_under_7: 'أولوية الأطفال',
      pregnant: 'أولوية الحمل',
      disability: 'أولوية ذوي الإعاقة',
      high_fever: 'أولوية الحرارة المرتفعة',
      veteran_relative: 'أولوية خاصة',
    },
    keyboard: {
      space: 'مسافة',
      backspace: 'حذف',
      clear: 'مسح',
      shift: 'أحرف كبيرة',
      close: 'إغلاق لوحة المفاتيح',
    },
  },
};
