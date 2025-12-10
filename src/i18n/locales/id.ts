export default {
  loading: "sedang diproses",
  error: {
    internet: {
      title: "Tidak Terhubung ke Internet",
      message: "Pastikan koneksi internet Anda aktif dan muat ulang"
    }
  },
  receipt: {
    createdAt: "dibuat",
    createdAtV2: "dibuat",
    estimation: "estimasi",
    shipper: "pengirim",
    receiver: "penerima",
    destination: "kota tujuan",
    home: "rumah",
    office: "kantor",
    goodsValue: "good value",
    totalCost: "total biaya",
    shippingCost: "biaya kirim",
    shippingCostV2: "B. Kirim",
    insurance: "asuransi",
    totalWeight: "total berat",
    taxBm: "Pajak/BM",
    others: "lain-lain",
    othersV2: "B. Lainnya",
    downloadApps:
      "Download Aplikasi Lion Parcel melalui Appstore atau Playstore dan lacak paketmu sekarang!",
    toc: "S&K : lionparcel.com/sk",
    goodValue: "good value",
    currencyDisplayGoodValue: "{value} USD",
    goodsPrice: "harga barang",
    returnFee: "biaya retur",
    returnFeeV2: "B. Retur",
    returnCost: "total retur",
    codFee: "Biaya COD",
    dfodFee: "Biaya DFOD",
    returStatement: "*jika terjadi retur",
    senderPage: "Lembar Pengirim",
    terms: "Syarat & ketentuan berlaku.",
    info: "Info lebih lanjut: https://lionparcel.com/sk",
    infoTracking: "untuk mengetahui\nstatus pengiriman\npaketmu!",
    infoTrackingPrn: {
      info1: "Ingin tahu status",
      info2: "paketmu? Yuk lacak",
      info3: "secara real-time!",
      info4: ""
    },
    scanHere: "scan di sini"
  },
  shipmentRates: {
    titleAddressOriginDestination: "Alamat Asal & Tujuan",
    titleShipmentType: "Produk Pengiriman",
    titleCommodityType: "Jenis Komoditas",
    placeholderSelectCommodity: "Ketik atau pilih nama komoditas",
    titleWeight: "Berat/Paket",
    titleDimensionPackage: "Dimensi Paket",
    titleDimensionSuffix: "P x L x T",
    titleItemPrice: "Harga Barang",
    placeholderItemPrice: "e.g 20.000",
    titlePrefixItemPrice: "IDR",
    titleButtonCheckRates: "Cek Tarif",
    titleToggleFilterOpen: "Hide",
    titleToggleFilterClose: "Show",
    errorMaximalWeight: "Maksimal berat",
    titleMenuDownload: "Download Tarif",
    subtitleMenuDownload:
      "Gunakan Download Tarif untuk membandingan antara tarif client dan partner. Sebelum mendownload, pastikan kembali semua data sudah terisi dengan benar dan sesuai.",
    titleRouteName: "Cek Tarif",
    placeholderOrigin: "Ketik atau pilih lokasi awal",
    placeholderDestination: "Ketik atau pilih destinasi",
    defaultOptionProduct: "Semua Produk",
    defaultOptionCommodity: "Semua Komoditas",
    emptyListMessage: "Belum ada data cek tarif yang dapat ditampilkan",
    titleDownloadSuccess: "Download Tarif Berhasil",
    titleNotFoundRates: "Harga tidak ditemukan",
    codYes: "Yes",
    codNo: "No",
    tooltipSLA:
      "SLA ini adalah level kota.<br />Akan ada peningkatan sistem SLA level<br />district atau alamat tujuan",
    detailRates: {
      commodity: "Komoditas",
      product: "Produk",
      shipmentRates: "Total Tariff",
      shipmentTime: "Estimasi Pengiriman Level Kota"
    },
    errorOttopackNotAllProduct:
      "Biaya Pengiriman untuk produk yang Anda pilih tidak termasuk Asuransi",
    errorOttopackAllProduct:
      "Biaya Pengiriman untuk produk OTOPACK150 dan OTOPACK250 tidak termasuk Asuransi",
    errorFullEmbargo:
      "Alamat asal & tujuan yang Anda pilih sedang dalam Embargo.",
    errorPartialEmbargo:
      "Beberapa komoditas pada alamat asal & tujuan yang Anda pilih sedang dalam Embargo.",
    titleAddressOrigin: "Kota Asal",
    titleAddressDestination: "Kota Tujuan"
  },
  modalButtonBackTitle: "Kembali",
  modalButtonTryAgainTitle: "Coba Lagi",
  errorNotFoundMessage: "Cek dan atur ulang filter yang Anda cari.",
  errorNotFoundTitle: "Filter tidak ditemukan",
  errorKeywordCaseNotFoundMessage: "Silahkan cari dengan kata kunci lainnya",
  errorKeywordCaseNotFoundTitle: "Tidak Menemukan Data Transaksi",
  invoice: {
    date: "tanggal",
    shipperName: "nama pengirim",
    shipperPhone: "telepon pengirim",
    shipperAddress: "alamat pengirim",
    conssigneeID: "ID penerima",
    conssigneeName: "nama penerima",
    conssigneePhone: "telepon penerima",
    conssigneeAddress: "alamat penerima",
    postCode: "kode pos",
    signatureOfShipper: "Tanda Tangan Pengirim",
    itemDescription: "Item Description/ Komoditi",
    unitValue: "Unit Value/Harga Barang",
    qty: "Quantity/Jumlah",
    totalValue: "Total Value/Total Harga Barang",
    weight: "Weight/Berat",
    note:
      "*Note : Publish rate not include tax fee (Ongkos kirim tidak termasuk biaya pajak)",
    term:
      "I declare all the information contained in this invoice to be true and correct, and i am willing to bear\nany cost if the information is incorrect. (Saya menyatakan semua informasi yang berada di invoice\nini adalah benar dan saya bersedia menanggung biaya jika informasi yang saya berikan salah)",
    commodity: "komoditas",
    HSCODE: "HSCODE",
    unitValueGoods: "unit value goods",
    totalItem: "total item",
    totalValueGoods: "total value goods",
    totalWeight: "total weight"
  },
  placeholderDatePicker: "Pilih Tanggal",
  showFilter: "Lihat",
  hideFilter: "Sembunyikan",
  showingPagination: "Menampilkan",
  cnManifest: {
    filterTypeSttListing: "Tipe STT Listing",
    filterTypeUser: "Tipe User",
    filterPartner: "Nama Client/Partner/Customer",
    filterDestinationCity: "Kota Tujuan",
    placeholderDestinationCity: "Ketik atau pilih kota tujuan",
    placeholderSttNo: "Ketik atau pilih No. STT",
    filterDateStart: "Dimulai Dari",
    filterDateEnd: "Sampai",
    errorInvalidStartDate: "Tanggal mulai tidak boleh lebih dari tanggal akhir",
    errorInvalidDuration: "Periode booking yang dapat dipilih max 14 hari",
    errorInvalidEndDate: "Tanggal akhir tidak boleh kurang dari tanggal mulai",
    emptyListMessage: "Belum ada data cek tarif yang dapat ditampilkan"
  },
  placeholderSTTColumn: "Cari No. STT",
  placeholderCargoColumn: "Cari No. Kargo",
  trackingCargo: {
    trackingSTTTabTitle: "Tracking STT",
    trackingCargoTabTitle: "Tracking Kargo",
    buttonTracking: "Lacak",
    buttonPrintReceipt: "Print Resi",
    buttonShowDetailStt: "Detail",
    sttDetailTitle: "Detail STT",
    titleToggleFilterOpen: "Sembunyikan",
    titleToggleFilterClose: "Selengkapnya",
    sttDetailInfo: {
      detailShipperName: "Nama Pengirim",
      detailRecipientName: "Nama Penerima",
      detailDistrictOriginCity: "Kecamatan, Kota Asal",
      detailDistrictDestinationCity: "Kecamatan, Kota Tujuan"
    },
    columnsSttDetail: {
      colNoSttGenesis: "No. STT Genesis",
      colNoSttElexys: "No. STT Elexys",
      colStatusPayment: "Status Pembayaran",
      colPieces: "Koli",
      colCurrentStatus: "Status Terkini",
      colCurrentStatusForModal: "Status terakhir",
      colResponse: "Sanggahan",
      colShipmentType: "Produk Pengiriman",
      colShipmentTime: "Estimasi",
      colShipmentTimeForModal: "Estimasi pengiriman",
      colChargeableWeight: "Berat Dikenakan Biaya",
      colAssessmentStatus: "Status adjusment"
    },
    sttHistoryTitle: "Riwayat Pengiriman",
    sttHistoryTitleLowerCase: "Riwayat pengiriman",
    columnHistoryStatus: {
      colStatusDate: "Tanggal Status",
      colCurrentStatus: "Status Terkini",
      colPieces: "Koli",
      colLocation: "Lokasi",
      colRemarks: "Keterangan"
    },
    error: {
      errMessageEmptyTitle: "Oops.. detail tracking tidak tersedia",
      errMessageEmpty: "data STT",
      errDataNotFoundTitle: "Data Tidak Ditemukan",
      errDataNotFoundMsg: "Maaf, data yang Anda cari tidak ditemukan.",
      errMessageEmptyCargo: "Data Cargo",
      errUnusedTitle: "STT Belum Digunakan",
      errUnusedMsg: "STT yang Anda cari belum digunakan atau <i>unused</i>."
    },
    sttReturn: "Pengganti",
    sttBefore: "Sebelumnya"
  },
  booking: {
    titleConfirmReject: "Pilih Alasan Pembatalan Booking",
    messageConfirmReject:
      "Nomor STT yang sudah dibatalkan tidak dapat dikembalikan.",
    submitConfirmReject: "Lanjutkan",
    cancelConfirmReject: "Kembali",
    placeholderReason: "Pilih alasan pembatalan",
    titleSuccessReject: "Booking Berhasil Dibatalkan !",
    messageSuccessReject:
      'STT dengan "{sttNumber}" berhasil dibatalkan. Alasan pembatalan akan terlihat pada detail status aktivitas.',
    messageInputNewStt:
      "Pembatalan booking dengan alasan diatas wajib memasukkan nomor STT terbaru.",
    errorInputNewStt: "Nomor STT tidak valid, cek & ubah lagi.",
    errorInputNewSttSame: "STT tidak boleh sama dengan yang di Cancel"
  },
  profile: {
    balanceAvailable: "Saldo Tersedia",
    logout: "Keluar",
    logoutConfirmTitle: "Yakin Ingin Keluar?",
    changePassword: {
      title: "Update New Password?"
    }
  },
  Nama: "{prefix}Nama{suffix}",
  balance: {
    balanceAvailable: "Saldo Tersedia",
    searchPlaceholder: "Cari No. STT",
    downloadButtontitle: "Download Mutasi",
    downloadPopupTitle: "Download Mutasi",
    activityTitle: "Aktifitas",
    activityPlaceholder: "Pilih jenis aktifitas",
    transactionDatePickerTitle: "Tanggal Transaksi",
    emptyMessage: "Oops.. Belum ada data yang dapat ditampilkan",
    tableTitle: {
      genesisTransactionId: "ID Transaksi Genesis",
      type: "Tipe Transaksi",
      activity: "Aktivitas",
      amount: "Jumlah",
      lastBalance: "Saldo Terakhir",
      trancasationDate: "Tanggal Transaksi"
    }
  },
  titleSearchReport: "Pencarian laporan",
  customStatus: {
    isPaid:
      "Terjadi kelebihan berat sehingga status tidak dapat diupdate ke {status}",
    delete:
      "Masukan No. STT atau Scan Barcode/QR Code</br>barang yang ingin dihapus dari daftar {status}.",
    deleteInOutHub:
      "Scan atau masukan nomor STT/bag/DEM untuk menghapus dari daftar update status.",
    confirmUpdateTitle: "Konfirmasi Pembuatan",
    titleSuccess: "STT Berhasil di Update ke {status}",
    successMessageNewStt:
      "STT {listStt} harus dikirim kembali dengan STT pengembalian <b>{newStt}</b>",
    successMessage: "Status STT berhasil diupdate menjadi {status}.",
    partialMessage:
      "Beberapa status STT berhasil diupdate menjadi {status}, namun terdapat kegagalan pada beberapa STT. Silahkan download untuk mengetahui kesalahan.",
    failedMessage: "Perubahan status {status} gagal dibuat.",
    buttonCancel: "Oke, mengerti"
  },
  bagging: {
    placeholderSearch: "Cari No. Bag",
    titleButtonCreate: "Buat Bagging",
    tableTitle: {
      partnerName: "Nama Partner",
      userType: "Tipe User",
      destinationType: "Kota tujuan",
      baggingDate: "Tanggal Bagging",
      totalPieces: "Total koli",
      notFoundSTTBagging: "No. STT/Bagging tidak ditemukan",
      weightGross: "Berat Kotor",
      totalSTTDG: "Jumlah STT DG",
      updatedBy: "Diubah oleh",
      createdBy: "Dibuat oleh"
    },
    createdBaggingDate: "Tanggal Dibuat",
    baggingConfirmationTitle: "Konfirmasi Pembuatan?",
    baggingConfirmationEditTitle: "Konfirmasi Perubahan",
    baggingConfirmationEditSub:
      "Anda yakin ingin menyimpan perubahan detail Bagging dengan No. {bagNo}",
    buttonProcessBagging: "Process",
    editBagging: "Ubah Bagging",
    editBaggingAndPrint: "Ubah Bagging & Print Label",
    successEditBagTitle: "Detail No. Bag {bagNo} berhasil diubah."
  },
  cargo: {
    notFoundCargoType:
      "Maaf, jadwal kargo yang Anda pilih sudah penuh atau tidak tersedia",
    successCreateMessage:
      "Pengiriman kargo dengan nomor<br /><b>“{cargoNo}”</b> berhasil dibuat.",
    successCreateMessageV2:
      "Pengiriman kargo dengan nomor<b> “{cargoNo}”</b><br />berhasil dibuat.",
    partialCreateMessage:
      "Beberapa No. STT berhasil dibuat jadwal pengiriman kargo<br />dengan nomor <b>“{cargoNo}”</b>. Namun terdapat kegagalan<br />pada beberapa STT. Silahkan hapus STT bermasalah untuk<br />melanjutkan pengiriman kargo.",
    confirmCreateCargoTitle: "Konfirmasi Pembuatan?",
    placeholderAdd: "Contoh: no. STT/bagging: 99LP1234567890123/88-22-12345678",
    secondPlaceholderAdd: "Masukan No. STT/Shipment/Bag ",
    confirmSubtitleEditCargo:
      "Pastikan kembali, seluruh detail STT sudah benar dan sesuai.",
    titlePopupEditCargo: "Perubahan Berhasil !",
    subtitlePopupEditCargo:
      "Detail pengiriman kargo dengan nomor<br/><b>“{cargoNo}”</b> berhasil diubah.",
    subtitlePartialEditCargo:
      "Beberapa No. STT dengan nomor kargo <b>“{cargoNo}”</b><br />berhasil diubah jadwal pengiriman kargo. Namun terdapat<br />kegagalan pada beberapa STT. Silahkan download untuk<br/>mengatahui kesalahan."
  },
  Loading: "Memuat",
  report: {
    title: "Laporan",
    searchByName: "Cari laporan",
    cards: {
      titleSttReport: "Laporan STT",
      colPartnerName: "Nama Partner",
      placeholderPartnerName: "Ketik atau pilih pos induk/cabang",
      colCity: "Kota",
      labelLastSyncData: "Terakhir Sync Data",
      descLastSyncData:
        "Refresh halaman untuk memperbarui informasi sync data terakhir",
      colDate: "Tanggal",
      labelAllPOS: "Semua POS",
      labelAllClient: "Semua Klien",
      waitingDownload:
        "Proses pencarian sedang berjalan, silahkan tunggu hingga proses pencarian selesai",
      reportType: "Tipe Laporan",
      reportSearch: "Pencarian laporan",
      generateFailed: "Generate gagal",
      reportTypeData: "Tipe Data",
      sttBookedBy: "STT dibooking oleh"
    }
  },
  optional: "opsional",
  bookingShipment: {
    column: {
      sttRecipientEmail: "Email Penerima",
      sttIdentityNumber: "Nomor ID Penerima",
      sttInterTaxNumber: "Nomor Tax ID Penerima",
      detailShipment: "Detail Pengiriman",
      manualSttNumber: "No. STT manual",
      externalRefNumber: "No. referensi eksternal",
      shipmentId: "Shipment ID",
      shipperName: "Nama Pengirim",
      recipientName: "Nama Penerima",
      shipperNameBookingNew: "Nama",
      recipientNameBookingNew: "Nama",
      shipperPhoneNumber: "No. Telepon Pengirm",
      recipientPhoneNumber: "No. Telepon Penerima",
      shipperAddress: "Alamat Pengirim",
      saveSender: "Simpan detail pengirim",
      saveReceiver: "Simpan detail penerima",
      recipientAddress: "Alamat Penerima",
      districtOriginCity: "Kecamatan, Kota Asal",
      districtDestinationCity: "Kecamatan, kota tujuan",
      postalCode: "Kode pos",
      itemDetails: "Detail Barang",
      selectServiceType: "Pilih Jenis Pengiriman",
      commodity: "Komoditas",
      insurance: "Asuransi",
      itemPrice: "Harga Barang",
      crossBorderInformation: "Free Trade Zone",
      taxIdentificationNumber: "No Registrasi Pajak (NPWP)",
      ftzIdNumber: "Nomor identitas",
      ftzEmail: "Email",
      shipmentStatus: "Status Pengiriman",
      additionalInformation: "Informasi Tambahan",
      additionalInterpack: "(Khusus INTERPACK)",
      additionalInterpackMaxi: "(Khusus INTERPACK MAXI)",
      commodityDetails: "Detail Komoditas",
      logisticsDocumentationPhoto: "Foto Pendukung",
      grossWeight: "Berat Kotor",
      dimensionsPackage: "Dimensi/Paket",
      dimensionWeight: "Berat Volume",
      totalItem: "Total Barang",
      totalGrossWeight: "Total Berat Kotor",
      totalDimensionWeight: "Total Berat Dimensi",
      chargeableWeight: "Berat Dikenakan Biaya",
      home: "Rumah",
      office: "Kantor",
      photo: "Foto",
      paymentMethod: "Metode Pembayaran",
      clientName: "Nama Klien",
      woodPacking: "Packing Kayu",
      piecePerPack: "Total Koli Per Kemasan",
      codFeeOptional: "Tagihan COD",
      protection: "Proteksi",
      shippingProtection: "Proteksi Pengiriman",
      titleCIPL:
        "Detail barang untuk CIPL (Commercial Invoice and Packing List)",
      detailitemCIPL: "Detail barang",
      quantityCIPL: "Kuantitas",
      priceCIPL: "Harga barang",
      numberShipment: "No Shipment",
    },
    detail: {
      createdFor: "Dibooking Untuk",
      shipperAddress: "Alamat Pengirim",
      shipperPhoneNumber: "No.Telepon Pengirim",
      recipientAddress: "Alamat Penerima",
      recipientPhoneNumber: "No. Telepon Penerima",
      addressType: "Tipe Alamat",
      serviceType: "Produk Pengiriman",
      totalPieces: "Jumlah Barang (Pieces/Koli)",
      totalChargeableWeight: "Total Berat Dikenakan Biaya",
      itemPriceEstimate: "Estimasi Harga Barang",
      shipmentInsurance: "Proteksi pengiriman",
      bookedBy: "Booked By",
      billedTo: "Billed to",
      source: "Source",
      returnDO: "DO Balikan",
      dimensions: "Dimensi (P x L x T)",
      troubledStatus: "Status Bermasalah",
      rejectedDate: "Tanggal Ditolak",
      modifiedDate: "Tanggal Diubah",
      createdDate: "Tanggal Dibuat",
      printReceipt: "Cetak File Resi",
      printThermalReceipt: "Print Thermal Resi",
      printThermalReceiptPDF: "Print Thermal Resi PDF",
      PrintBasic: "Print Basic/Save to PDF",
      PrintCommercialInvoice: "Print Commercial Invoice",
      bookedVia: "Dibooking Via",
      estimatedArrivalTime: "Estimasi tiba"
    },
    action: {
      addItems: "Tambah Barang",
      saveShipperData: "Simpan Data Pengirim",
      saveRecipientData: "Simpan Data Penerima",
      cancelBooking: "Batalkan Booking",
      editBooking: "Ubah Booking",
      buttonQuit: "Keluar",
      buttonStay: "Kembali"
    },
    placeholder: {
      shipperName: "Masukkan nama",
      shipperPhoneNumber: "Masukkan nomor telepon",
      recipientName: "Masukkan nama",
      shipperAddress: "Masukkan alamat",
      recipientAddress: "Masukkan alamat",
      districtOriginCity: "Ketik atau pilih alamat asal",
      districtDestinationCity: "Masukkan & pilih kecamatan/kota tujuan",
      postalCode: "Masukkan & pilih kode pos",
      commodity: "Pilih komoditas",
      itemPrice: "Harga barang minimum Rp10.000",
      taxIdentificationNumber: "00.000.000.0-000.000",
      shipmentStatus: "Pilih status pengiriman yang akan dikirim",
      commodityDetails: "Masukan detail komoditas",
      dimensionsPackage: "P x L x T",
      codFee: "Tagihan COD minimum Rp10.000",
      email: "Masukan email penerima",
      sttIdentityNumber: "Masukan nomor ID penerima",
      sttInterTaxNumber: "Masukan nomor tax ID penerima",
      shipmentId: "Masukkan shipment ID"
    },
    description: {
      logisticsDocumentationPhotoOne:
        "Foto pendukung dapat berupa foto paket sebelum dipacking, foto paket sesudah dipacking, foto ID (KTP) dan foto Tax Id (NPWP) Penerima.",
      logisticsDocumentationPhotoTwo:
        "Maks. file: 5 MB, Format: jpg, png. Rekomendasi dimensi 2 : 4 (contoh: 200px X 800px)"
    },
    product: {
      tagline: "Pengiriman Internasional",
      sla: "hari kerja",
      descAgent: "Diskon Agen",
      zeroCurrency: "Rp-"
    },
    validate: {
      uploadPhotos: "Harap unggah minimal 3 foto",
      itemPrice: "Harga barang minimal Rp10.000"
    },
    estimation: {
      totalCost: "Total Tarif",
      title: "Detail Pembayaran",
      cityRate: "City Rate",
      forwardRate: "Forward Rate",
      shipmentRates: "Biaya Pengiriman",
      commoditySurcharge: "Biaya Tambahan Komoditas",
      weightAdditionalCharge: "Biaya Tambahan Berat",
      additionalDocumentCost: "Biaya Tambahan Dokumen",
      woodpackingCost: "Biaya Packing Kayu",
      additionalCost: "Biaya Tambahan",
      insurance: "Proteksi",
      shippingProtectionFee: "Proteksi",
      adminCost: "Biaya Admin",
      taxEstimate: "Est. Pajak",
      returnCost: "Biaya Retur",
      protection: "Proteksi pengiriman",
      protectionCost: "Biaya admin proteksi pengiriman"
    },
    payment: {
      title: "Jenis Pembayaran",
      cash: "Tunai",
      choose: "Pilih jenis pembayaran"
    },
    bookButton: {
      printLater: "Booking, Print Nanti",
      printThermal: "Booking, Print Thermal Resi",
      printThermalPdf: "Booking, Print Thermal Resi PDF",
      printBasic: "Booking, Print Basic/Save to PDF",
      failedBook: "Booking Gagal !"
    },
    placeholderSelect: {
      selectDistrictOriginCity: "Pilih kecamatan, kota asal",
      SelectDistrictDestinationCity: "Pilih kecamatan, kota tujuan",
      SelectclientPartner: "Pilih client/partner",
      selectDate: "Pilih tanggal"
    },
    list: {
      searchStt: "Search for STT number",
      filter: {
        bookingPeriod: "Periode",
        BookedFor: "Booked For",
        shipperPhoneNumber: "No Telepon Pengirim",
        recipientPhoneNumber: "No Telepon Penerima",
        serviceType: "Produk",
        selectServiceType: "Pilih Produk",
        selectStatus: "Pilih Status",
        status: "Status",
        shipmentInsurance: "Asuransi Pengiriman"
      },
      table: {
        noSTTGenesis: "No. STT Genesis",
        shipmentID: "Shipment ID",
        destinationAddress: "Alamat Tujuan",
        status: "Status",
        bookingDate: "Tanggal Booking",
        totalPieces: "Total Koli",
        totalWeight: "Total Berat",
        serviceType: "Jenis pengiriman",
        commodity: "Komoditas",
        createdFor: "Dibuat Untuk",
        insurance: "Asuransi",
        troubledStatus: "Status Bermasalah",
        clientName: "Nama Klien",
        lastStatus: "Status Terakhir",
        bookedFor: "Dibooking untuk",
        destinationCity: "Kota tujuan"
      },
      action: {
        createBooking: "Booking Retail",
        edit: "Ubah Booking",
        thermalReceipt: "Print Thermal Resi",
        thermalPdf: "Print Thermal Resi  PDF",
        basicPdf: "Print Basic/Save to PDF"
      }
    },
    tooltip: {
      manualStt: "Manual STT (Opsional)",
      manualSttMsg: "Isi jika ingin menggunakan STT Manual.",
      insurance: "Biaya proteksi:",
      insuranceMsg: `
          <ul class="custom-list">
            <li>Tier 1: Harga barang Rp1 - Rp1.000.000, <b>biaya proteksi flat Rp950</b></li>
            <li>Tier 2: Harga barang di atas Rp1.000.000 - Rp3.000.000, <b>biaya proteksi flat Rp4.750</b></li>
            <li>Tier 3: Harga barang di atas Rp3.000.000 - Rp5.000.000, <b>biaya proteksi flat Rp8.550</b></li>
            <li>Tier 4: Harga barang di atas Rp5.000.000 - Rp10.000.000, <b>biaya proteksi flat Rp19.000</b></li>
            <li>Tier 5: Harga barang di atas Rp10.000.000 - Rp20.000.000, <b>biaya proteksi flat Rp38.000</b></li>
            <li>Tier 6: Harga barang di atas Rp20.000.000 - Rp1.000.000.000, <b>biaya proteksi flat 0,27% dari harga barang</b></li>
          </ul>`,
      tax: "No. Registrasi Pajak (NPWP)",
      taxMsg:
        "Wajib Pajak bisa individu atau perusahaan sesuai dengan yang sudah terdaftar.",
      shipmentStatus: "Status Pengiriman",
      shipmentStatusMsg:
        "Status pengiriman berlaku untuk pengiriman dari Kota Asal FTZ. Isi dengan kondisi barang yang akan dikirimkan.",
      detailCommodity: "Detail Komoditas",
      detailCommodityMsg:
        "Isi dengan informasi detail dari komoditas pengiriman",
      weight: "Berat Barang (kg)",
      weightMsg:
        "Minimum berat barang adalah 1 kg. Masukan desimal dengan “,” bila dibutuhkan.",
      updateCost: "Perbarui Harga",
      shipmentId: "Khusus booking shipment korporat pickup (CP)"
    },
    error: {
      noRef: "No. Referensi eksternal wajib diisi",
      minimumRef: "Nomor referensi eksternal minimum 3 angka.",
      senderName: "Nama pengirim wajib diisi",
      recipientName: "'Nama penerima wajib diisi",
      senderNamePhone: "No. Telepon pengirim wajib diisi",
      recipientNamePhone: "No. Telepon penerima wajib diisi",
      invalidNumber: "Nomor telpon tidak valid, mohon ulangi kembali",
      senderAddress: "Alamat pengirim wajib diisi",
      recepientAddress: "Alamat penerima wajib diisi",
      destination: "Kecamatan, Kota Tujuan wajib diisi",
      addressType: "Tipe Alamat wajib diisi",
      postalCode: "Kode Pos wajib diisi",
      commodity: "Komoditas ini tidak aktif",
      mandatoryCommodity: "Komoditas wajib dipilih.",
      itemPrice: "Harga barang wajib diisi",
      detailCommodity: "Detail komoditas wajib diisi",
      serviceType: "Produk pengiriman wajib dipilih",
      embargoStatus: "Kota tujuan pengiriman masih berstatus Embargo",
      sameOriginDestination: "Alamat pengirim dan penerima tidak boleh sama",
      phoneCountryCode: "Masukan code negara dengan benar",
      phoneCharacter: "No. Telepon tidak boleh kurang dari 5 karakter",
      inactiveCity: "Kota dan atau Kecamatan Tidak Aktif",
      inactiveCommodity: "Komoditas tidak aktif",
      commodityNotFound: "Data tidak ditemukan",
      insurance: "Asuransi pengiriman wajib diisi",
      inactiveInsurance: "Asuransi tidak aktif",
      shipmentStatus: "Status pengiriman wajib diisi",
      uploadPhoto:
        "Gagal mengunggah Foto {value} ke storage. Harap hapus dan coba lagi.",
      weightMaximum:
        "Total berat barang melebihi batas maksimum yaitu 400 kg/STT",
      totalPayment: "Total Pembayaran",
      additionalInfoEmailRequired: "Email wajib diisi",
      additionalInfoEmailFormat: "Format email tidak valid",
      sttIdentityNumberRequired: "Nomor identitas penerima wajib diisi",
      sttIdentityNumberMaxLength: "Nomor ID penerima maksimum 100 karakter",
      sttInterTaxNumberRequired: "Nomor registrasi pajak penerima wajib diisi",
      sttInterTaxNumberMaxLength: "Nomor Tax ID penerima maksimum 100 karakter",
      embargo: "Rute sedang embargo",
      routeNotFound: "Rute belum tersedia"
    },
    message: {
      updated: "berhasil diubah"
    }
  },
  bookingShipmentV2: {
    action: {
      duplicateRetail: "Duplicate STT untuk retail",
      duplicateClient: "Duplicate STT untuk client"
    }
  },
  selecDate: "Pilih tanggal",
  manifest: {
    product: "Produk"
  },
  pickup: {
    confirmTitleCreate: "Konfirmasi Pembuatan",
    confirmTextSuccess: "Process"
  },
  partnerManagement: {
    fileAttachment: "Berkas Pendukung",
    validate: {
      minimumUpload: "Harap unggah minimal 3 file",
      processUpload: "Sedang mengunggah file ke storage",
      processDelete: "Sedang menghapus file dari storage"
    },
    description: {
      fileOne:
        "Berkas pendukung dapat berupa foto/file NPWP, KTP, KK, Dokumen Penutupan POS atau berkas lainnya. ",
      fileTwo:
        "Maks. file: 3 MB, Format: jpg, png, pdf. Rekomendasi dimensi 2 : 4 (contoh: 200px X 800px)"
    },
    label: {
      attachment: "Lampiran"
    },
    error: {
      uploadFile:
        "Gagal mengunggah Lampiran {value} ke storage. Harap hapus dan coba lagi."
    }
  },
  Process: "Proses",
  Region: "Wilayah",
  revamp: {
    booking: {
      client: "Klien",
      pos: "POS",
      serviceAvailable: "Anda belum tersedia layanan",
      codOrDfod: "COD atau DFOD",
      contactLP: ", hubungi Admin Lion Parcel.",
      detailSender: "Detail pengirim",
      detailRecipient: "Detail penerima",
      detailPackageAndServiceType: "Detail Barang & Jenis Pengiriman",
      itemWeight: "Berat barang",
      insuranceWarning:
        "Pengiriman tanpa asuransi hanya dapat di klaim sebesar 10x ongkir / maksimal Rp2.000.000",
      deliveryInsurance: "Asuransi Pengiriman",
      detailCommodity: "Detail Komoditas",
      additionalPhoto: "Foto Pendukung",
      beforeAndAfterPackingPhoto: "Foto sebelum & sesudah paket packing",
      packageBeforePacking: "Paket sebelum packing",
      packageAfterPacking: "Paket sesudah packing",
      recipientIdPhoto: "Foto ID Penerima",
      recipientId: "ID Penerima",
      recipientTaxIdPhoto: "Foto Tax ID Penerima",
      bookNow: "Booking sekarang",
      selectSchedule: "Pilih jadwal",
      shippingProtection: "Proteksi pengiriman",
      shippingIsProtected: "Pengiriman sudah terproteksi",
      recipientIdNumber: "Nomor ID penerima",
      recipientTaxIdNumber: "Nomor tax ID penerima",
      shippingRate: "Biaya pengiriman",
      codAmount: "Tagihan COD",
      heavyWeightSurcharge: "Berat dikenakan biaya",
      totalPieces: "Total koli",
      billedTo: "Ditagihkan ke",
      paymentMethod: "Metode pembayaran",
      publishRatesShippingSurcharge: "Publish rates + shipping surcharge",
      originForwardRates: "Origin forward rates",
      destinationForwardRates: "Destination forward rates",
      totalShippingRates: "Total Biaya pengiriman",
      commoditySurcharge: "Biaya tambahan komoditas",
      documentSurcharge: "Biaya tambahan dokumen",
      heavyWeightAdditionalSurcharge: "Biaya tambahan berat",
      woodPackingSurcharge: "Biaya packing kayu",
      totalSurcharge: "Total biaya tambahan",
      protectionFee: "Proteksi",
      protectionAdminFee: "Biaya admin proteksi",
      codItemPrice: "Harga barang",
      codCost: "Biaya COD",
      tacticalPromo: "Tactical promo",
      campaignPromo: "Campaign promo",
      totalRates: "Total tarif",
      chargesPayableByRecipient: "Biaya yang dibayar penerima",
      taxEstimate: "Estimasi Pajak",
      returnCost: "Biaya retur",
    }
  },
  remarks: {
    misbooking: "Kecamatan/kota pada resi tidak sesuai detail alamat.",
    change: "Ubah remark"
  },
  onProcessStt: {
    filter: {
      searchPlaceholder: "Cari No. STT genesis/elexys"
    },
    table: {
      sttNumber: "No. STT",
      shipmentNumber: "No. shipment",
      destination: "Alamat tujuan",
      status: "Status terakhir",
      adjustmentStatus: "Status Adjustment",
      serviceType: "Jenis pengiriman",
      bookingDate: "Tanggal booking",
      lastUpdate: "Tanggal diupdate",
      bookingFor: "Dibooking untuk",
      destinationCity: "Kota tujuan"
    }
  },
  customProcess: {
    reasonPlaceholder: "Pilih alasan",
    titleModalReroute: "Konfirmasi update status?",
    titleModalMisbooking: "Konfirmasi update status?",
    msgModalRerouteMisbooking:
      "Pastikan kembali seluruh detail STT sudah benar dan sesuai, karena akan dilakukan pemotongan saldo POS terkait.",
    titleModalRejected: "Update status STT ke REJECTED?",
    msgModalRejected: "Pastikan kembali seluruh detail STT sudah sesuai.",
    titleModalDefault: "Konfirmasi Perubahan",
    msgModalDefault:
      "Pastikan kembali, seluruh detail STT sudah benar dan sesuai."
  },
  customProcessManifest: {
    consolidatorCity: "Nama Partner",
    createdBy: "Dibuat oleh",
    createdDateAndTime: "Tanggal dibuat",
    status: "Status terbaru",
    totalSTTPieces: "Total STT/koli",
    totalGrossWeight: "Total berat kotor",
    totalDimensionWeight: "Total berat dimensi",
    noSTT: "No. STT",
    noSTTReplacement: "No. STT pengganti",
    originCity: "Kota asal",
    destinationCity: "Kota tujuan",
    origin: "Origin",
    destination: "Dest.",
    grossWeight: "Berat kotor",
    dimensionweight: "Berat dimensi",
    chargeableWeight: "Berat dikenakan biaya",
    vehicleNumber: "Nomor kendaraan"
  },
  bookingV3: {
    shipperPhoneNumber: "No. telepon",
    recipientPhoneNumber: "No. telepon",
    shipperAddress: "Alamat",
    recipientAddress: "Alamat",
    districtCity: "Kecamatan, kota",
    list: {
      searchStt: "Cari no. STT/shipment",
      filter: {
        bookingPeriod: "Periode",
        BookedFor: "Booked For",
        shipperPhoneNumber: "No Telepon Pengirim",
        recipientPhoneNumber: "No Telepon Penerima",
        serviceType: "Produk",
        selectServiceType: "Pilih Produk",
        selectStatus: "Pilih Status",
        status: "Status",
        shipmentInsurance: "Asuransi Pengiriman"
      },
      table: {
        noSTTGenesis: "No. STT Genesis",
        shipmentID: "Shipment ID",
        destinationAddress: "Alamat Tujuan",
        status: "Status",
        bookingDate: "Tanggal Booking",
        totalPieces: "Total Koli",
        totalWeight: "Total Berat",
        serviceType: "Produk",
        commodity: "Komoditas",
        createdFor: "Dibuat Untuk",
        insurance: "Asuransi",
        troubledStatus: "Status Bermasalah",
        clientName: "Nama Klien"
      },
      action: {
        createBooking: "Booking Retail",
        edit: "Ubah Booking",
        thermalReceipt: "Print Thermal Resi",
        thermalPdf: "Print Thermal Resi  PDF",
        basicPdf: "Print Basic/Save to PDF"
      }
    },
    commodity: "Komoditas",
    commodityNote: "Isi komoditas sesuai",
    commodityTnC: "syarat & ketentuan.",
    commodityPlaceholder: "Masukkan atau pilih komoditas",
    commodityRecommendationErrorTitle: "Terjadi kendala sistem",
    commodityRecommendationErrorMessage:
      "Klik “Muat Ulang” untuk memperbarui halaman.",
    commodityRecommendationErrorButton: "Muat Ulang",
    commodityViewAll: "Lihat semua",
    commodityMostUsed: "Paling sering dipilih",
    commodityEmptyByCategory: "Masukkan kata kunci atau pilih kategori.",
    commodityEmptySearch:
      "Pencarian tidak ditemukan. Cek & ubah kata kunci lain.",
    commoditySearchResult: "Hasil pencarian",
    commodityErrorRequired: "Komoditas wajib diisi.",
    commodityErrorInactive: "Komoditas tidak aktif.",
    commodityNotFound: "Komoditas tidak ditemukan.",
    receiptLanguage: "Bahasa resi",
    errorCountryNotFound: "Negara tidak ditemukan",
    errorCustomerNotFound: "Data pelanggan tidak ditemukan",
    productType: {
      title: "Jenis pengiriman",
      info: {
        infoPrice: "Harga belum termasuk",
        otherPrice: "biaya lainnya",
        infoTariff: ", cek total tarif di ringkasan!"
      },
      titleToggle: "Diskon Agen",
      tooltip: {
        title: "Biaya lainnya (jika ada):",
        priceMsg: `<ul class="px-2 py-4">
        <li>• Biaya tambahan komoditas</li>
        <li>• Biaya tambahan berat</li>
        <li>• Biaya tambahan dokumen</li>
        <li>• Biaya packing kayu</li>
        <li>• Biaya proteksi</li>
        <li>• Biaya admin proteksi</li>
        <li>• Biaya COD</li>
      </ul>`
      },
      card: {
        labelDay: "hari",
        labelDiscountAgen: "Diskon Agen",
        labelAvailable: "Belum tersedia",
        labelEmbargo: "Embargo"
      },
      error: {
        errorSystem: {
          title: "Terjadi kendala sistem",
          subtitle: "Klik “Muat Ulang” untuk memperbarui halaman.",
          button: "Muat ulang"
        }
      },
    },
    sttManualReference: {
      labelStt: "No. STT manual",
      placeholderStt: "Masukkan nomor STT manual",
      labelOptional: "(opsional)",
      labelReference: "No. referensi eksternal",
      placeholderReference: "Masukkan nomor referensi eksternal",
      checkStt: "Sedang memeriksa",
      error: {
        sttManual: "Format nomor STT manual tidak valid.",
        required: "No. referensi eksternal wajib diisi",
        minRefExt: "Nomor referensi eksternal minimum 3 angka",
        refExtAlreadyUsed: "Nomor referensi eksternal sudah terpakai",
        refExtFailedSystem: "Gagal karena kendala sistem."
      },
      success: {
        sttApproved: "Nomor referensi eksternal bisa digunakan."
      }
    },
    deliveryService: {
      label: "Layanan pengiriman",
      error: {
        eligibleDestinationCOD: "Kota tujuan belum bisa COD/DFOD.",
        phoneNumberBlacklist: "Tidak bisa COD/DFOD, hubungi CS LP.",
        phoneNumberLimit: "Melebihi limit transaksi COD/DFOD.",
        eligiblePartnerCOD: "Mitra belum bisa COD/DFOD",
        eligibleCOD: "Pengirim tidak bisa COD/DFOD"
      }
    },
    docInternational: {
      title: "Detail pengiriman luar negeri ",
      titleFTZ: "Free trade zone",
      CIPLLabel:
        "Detail barang untuk CIPL (Commercial Invoice and Packing List)",
      CIPLLabelFTZ:
        "Detail barang untuk CIPL (Commercial Invoice and Packing List)",
      commodityPlaceholder: "Masukkan atau pilih barang di lihat semua",
      commodityPlaceholderFTZ: "Masukkan atau pilih barang di lihat semua",
      emailLabel: "Email penerima",
      idNumberLabel: "Nomor identitas penerima",
      taxNumberLabel: "Nomor registrasi pajak penerima",
      shipmentStatusLabel: "Status pengiriman",
      shipmentStatusLabelFTZ: "Status pengiriman",
      emailLabelFTZ: "Email",
      idNumberLabelFTZ: "Nomor identitas",
      taxNumberLabelFTZ: "Nomor registrasi pajak",
      supportingDocumentLabel: "Foto pendukung",
      supportingDocumentLabelFTZ: "Foto pendukung",
      supportingDocumentIdLabel: "Kartu identitas",
      supportingDocumentIdLabelFTZ: "Kartu identitas",
      supportingDocumentTaxLabel: "Kartu registrasi pajak",
      supportingDocumentTaxLabelFTZ: "Kartu registrasi pajak",
      supportingDocumentBeforePackingLabel: "Paket sebelum packing",
      supportingDocumentBeforePackingLabelFTZ: "Paket sebelum packing",
      supportingDocumentAfterPackingLabel: "Paket sesudah packing",
      supportingDocumentAfterPackingLabelFTZ: "Paket sesudah packing",
      supportingDocumentSpec: "Maks. file: 5 MB, Format: jpg, jpeg, png",
      supportingDocumentSpecFTZ: "Maks. file: 5 MB, Format: jpg, jpeg, png",
      emailPlaceholder: "Masukkan email penerima",
      emailPlaceholderFTZ: "Masukkan email penerima",
      idNumberPlaceholder: "Masukkan nomor identitas penerima",
      idNumberPlaceholderFTZ: "Masukkan nomor identitas penerima",
      taxNumberPlaceholder: "Masukkan nomor registrasi pajak penerima",
      taxNumberPlaceholderFTZ: "Masukkan nomor registrasi pajak penerima",
      shipmentStatusPlaceholder: "Masukkan status pengiriman",
      shipmentStatusPlaceholderFTZ: "Masukkan status pengiriman",
      goodsPricePrefix: "Rp",
      goodsPricePrefixFTZ: "Rp",
      deleteCIPLBtnText: "Hapus",
      deleteCIPLBtnTextFTZ: "Hapus",
      addCIPLBtnText: "Tambah barang",
      addCIPLBtnTextFTZ: "Tambah barang",
      itemDetailCIPLHeadingText: "Detail barang",
      itemDetailCIPLHeadingTextFTZ: "Detail barang",
      quantityCIPLHeadingText: "Kuantitas",
      quantityCIPLHeadingTextFTZ: "Kuantitas",
      itemPriceCIPLHeadingText: "Harga barang",
      itemPriceCIPLHeadingTextFTZ: "Harga barang",
      error: {
        emailMandatory: "Email penerima wajib diisi.",
        idNumberMandatory: "Nomor identitas penerima wajib diisi.",
        taxNumberMandatory: "Nomor registrasi pajak penerima wajib diisi.",
        taxNumberMin: "Nomor registrasi pajak minimal 15 karakter",
        emailValid: "Email penerima tidak valid",
        emailValidFTZ: "Email tidak valid",
        itemDetailMandatory: "Detail barang wajib diisi.",
        quantityMandatory: "Kuantitas wajib diisi",
        goodsPriceMandatory: "Harga barang wajib diisi",
        supportingDocumentMandatory: "Foto pendukung wajib diisi",
        supportingDocumentMaxSize: "File foto pendukung maksimum 5 MB."
      }
    },
    modalSuccess: {
      title: "Booking berhasil!",
      print: "Print thermal resi PDF",
      close: "Tutup",
      recipient: "Penerima",
      serviceType: "Jenis pengiriman",
      chargableWeight: "Berat dikenakan biaya",
      destination: "Kecamatan, kota tujuan",
      estimation: "Estimasi pengiriman",
      codFee: "Biaya COD",
      payable: "Biaya yang harus dibayar penerima",
      tariff: "Total tarif"
    },
    modalFailed: {
      title: "Booking gagal!",
      balance: "Saldo POS saat ini",
      price: "Harga booking",
      reason: {
        title: "Alasan:",
        embargo: "Rute terjadi embargo",
        freeze: "Akun dibekukan, hubungi CS Lion Parcel.",
        connection: "Koneksi internet terganggu",
        inactive: "Akun tidak aktif, hubungi CS Lion Parcel.",
        tariff: "Tarif tidak tersedia",
        posFreeze: "Akun POS dibekukan, hubungi CS Lion Parcel.",
        posInactive: "Akun POS tidak aktif, hubungi CS Lion Parcel.",
        codUnavailable: "COD tidak tersedia",
        priceChange: "Harga berubah",
        clientFreeze: "Akun klien dibekukan, hubungi CS Lion Parcel.",
        clientInactive: "Akun klien tidak aktif, hubungi CS Lion Parcel.",
        system: "Terjadi kendala sistem",
        commodity: "Komoditas tidak aktif",
        balance: "Saldo POS tidak cukup",
        balanceNegative: "Saldo minus"
      },
      button: {
        back: "Kembali",
        understand: "Oke, mengerti",
        reload: "Muat ulang",
        changeDestinationProduct: "Ubah tujuan/jenis pengiriman lain ",
        chooseOther: "Pilih layanan lain",
        changeCommodity: "Ubah komoditas lain",
        topUp: "Top up sekarang"
      }
    },
    senderName: {
      error: {
        required: "Nama wajib diisi.",
        min: "Nama minimum 3 karakter."
      }
    },
    senderPhone: {
      valid: "Nomor telepon valid.",
      fraud: {
        limited1: "Nomor telah melebihi",
        limited2: "limit transaksi",
        limited3: "COD/DFOD per hari.",
        limitedTooltip:
          "Nomor handphone baru memiliki batas transaksi COD/DFOD per hari sebesar 10 STT (tidak termasuk CNX) atau total tarif STT melebihi Rp300.000.",
        suspected: "Nomor memiliki tingkat retur COD/DFOD yang tinggi."
      },
      error: {
        required: "Nomor telepon wajib diisi.",
        invalid: "Nomor telepon tidak valid.",
        checkGuide: "Cek panduan",
        checkGuideTooltip: `<b>Nomor MSISDN (Mobile Subscriber Integrated Services Digital Network)</b></br>
        Nomor harus diawali angka 8 & minimal 11 digit.</br></br>
        <b>Nomor PSTN (Public Switched Telephone Network)</b></br>
        Nomor tidak boleh diawali angka 1 atau 8 & minimal 8 digit.`
      }
    },
    senderAddress: {
      error: {
        required: "Alamat wajib diisi.",
        min: "Alamat minimum 3 karakter.",
        senderRecipientMismatch:
          "Alamat pengirim dan penerima tidak boleh sama."
      }
    },
    receiverName: {
      error: {
        required: "Nama wajib diisi.",
        min: "Nama minimum 3 karakter."
      }
    },
    receiverPhone: {
      valid: "Nomor telepon valid.",
      fraud: {
        limited: "Nomor telah melebihi {highlight} COD/DFOD per hari.",
        limitedKeyword: "limit transaksi",
        limitedTooltip:
          "Nomor handphone baru memiliki batas transaksi COD/DFOD per hari sebesar 10 STT (tidak termasuk CNX) atau total tarif STT melebihi Rp300.000.",
        suspected: "Nomor memiliki tingkat retur COD/DFOD yang tinggi."
      },
      error: {
        required: "Nomor telepon wajib diisi.",
        invalid: "Nomor telepon tidak valid.",
        checkGuide: "Cek panduan",
        checkGuideTooltip: `<b>Nomor MSISDN (Mobile Subscriber Integrated Services Digital Network)</b></br>
        Nomor harus diawali angka 8 & minimal 11 digit.</br></br>
        <b>Nomor PSTN (Public Switched Telephone Network)</b></br>
        Nomor tidak boleh diawali angka 1 atau 8 & minimal 8 digit.`
      }
    },
    receiverAddress: {
      error: {
        required: "Alamat wajib diisi.",
        min: "Alamat minimum 3 karakter.",
        senderRecipientMismatch:
          "Alamat pengirim dan penerima tidak boleh sama."
      }
    },
    receiverDestinationCity: {
      error: {
        notfound: "Kecamatan, kota tujuan tidak ditemukan.",
        required: "Kecamatan, kota tujuan wajib diisi.",
        embargo: "Rute yang Anda pilih terjadi embargo.",
        unavailable: "Rute yang Anda pilih belum tersedia."
      }
    },
    receiverPostalCode: {
      error: {
        notfound: "Kode pos tidak ditemukan.",
        required: "Kode pos wajib diisi."
      }
    },
    shipment: {
      chargeableWeight: {
        label: "Berat dikenakan biaya",
        detail: "Detail berat barang",
        totalItem: "Total barang",
        totalGrossWeight: "Total berat kotor",
        totalDimensionWeight: "Total berat dimensi"
      },
      checkTariff: {
        label: "Total tarif",
        detail: {
          title: "Detail pembayaran",
          ratesAndsurcharge: "Publish rates + shipping surcharge",
          originRates: "Origin forward rates",
          destinationRates: "Destination forward rates",
          shippingCost: "Biaya pengiriman",
          surcharge: {
            commodity: "Biaya tambahan komoditas",
            weight: "Biaya tambahan berat",
            document: "Biaya tambahan dokumen",
            woodpacking: "Biaya packing kayu",
            total: "Total biaya tambahan"
          },
          insurance: {
            protection: "Proteksi",
            free: "Gratis",
            basic: "Basic",
            adminFee: "Biaya admin proteksi"
          },
          cod: {
            itemPrice: "Harga barang COD",
            cost: "Biaya COD"
          },
          promo: {
            tactical: "Tactical promo",
            campaign: "Campaign promo"
          },
          chargesPayable: "Biaya yang harus dibayar penerima",
          estimationTax: "Estimasi pajak",
          returnCost: "Biaya retur",
          error: "Kendala sistem"
        }
      },
      detailItems: {
        label: "Detail koli"
      },
      itemPrice: {
        label: "Harga barang",
        placeholder: "Masukkan harga barang",
        error: {
          mandatory: "Harga barang wajib diisi.",
          minimum: "Minimal harga barang",
          ottopack: "Harga barang harus di atas atau sama dengan 5 juta"
        }
      },
      codAmount: {
        label: "Tagihan COD",
        placeholder: "Masukkan tagihan COD",
        info: "Jika kosong, tagihan sesuai harga barang."
      },
      insurance: {
        label: "Proteksi",
        protected: "Pengiriman sudah terproteksi",
        protection: "Proteksi pengiriman",
        discount: "diskon agen",
        tooltip: {
          title: "Biaya proteksi:",
          message: `
            <ul class="custom-list">
              <li>Tier 1: Harga barang Rp1 - 1jt, <b>biaya proteksi flat Rp950</b></li>
              <li>Tier 2: Harga barang di atas 1jt - 3jt, <b>biaya proteksi flat Rp4.750</b></li>
              <li>Tier 3: Harga barang di atas 3jt - 5jt, <b>biaya proteksi flat Rp8.550</b></li>
              <li>Tier 4: Harga barang di atas 5jt - 10jt, <b>biaya proteksi flat Rp19.000</b></li>
              <li>Tier 5: Harga barang di atas 10jt - 20jt, <b>biaya proteksi flat Rp38.000</b></li>
              <li>Tier 6: Harga barang di atas 20jt - 1m, <b>biaya proteksi flat 0,27%</b> dari harga barang</li>
            </ul>`
        }
      },
      weightPieces: {
        title: "Berat koli",
        grossWeight: "Berat kotor",
        dimension: "Dimensi/paket (P x L x T)",
        dimensionWeight: "Berat dimensi",
        remove: "Hapus",
        addItems: "Tambah koli",
        weightAbove: "Berat diatas",
        charged:
          " akan dikenakan biaya tambahan & Anda tidak dapat menambah koli lagi.",
        districtOnePiece: "Kecamatan, kota tujuan hanya 1 koli.",
        error: {
          mandatoryWeight: "Berat kotor wajib diisi",
          mandatoryDimension: "Dimensi paket wajib diisi",
          maximumWeight:
            "Total berat barang melebihi batas maksimum 400 kg/STT.",
          weightAbove: "Berat diatas",
          prohibitedOnePiece: "hanya diperbolehkan 1 koli.",
          prohibitedChangeWeight: "Perubahan penurunan berat tidak diijinkan."
        },
        tooltip: {
          title: "Berat dimensi dihitung :",
          message: `
              <li>Jenis pengiriman <b>BOSSPACK, REGPACK, JAGOPACK</b> dihitung dengan (Panjang x lebar x tinggi)/Rp6.000</li>
              <li>Jenis pengiriman <b>INTERPACK</b> dihitung dengan (Panjang x lebar x tinggi)/Rp5.000</li>
              <li>Jenis pengiriman <b>BIGPACK</b> dihitung dengan (Panjang x lebar x tinggi)/Rp4.000</li>
              <li>Jenis pengiriman <b>OTOPACK 150cc</b> tidak dihitung dengan volume. Langsung terhitung 120 kg</li>
              <li>Jenis pengiriman <b>OTOPACK 250cc</b> tidak dihitung dengan volume. Langsung terhitung 180 kg</li>
            `
        }
      }
    },
    bookButton: {
      printLater: "Booking, print nanti",
      printThermal: "Booking, print thermal resi",
      printThermalPdf: "Booking, print thermal resi PDF",
      printBasic: "Booking, print basic/save to PDF",
      failedBook: "Booking Gagal !",
      printA4Pdf: "Booking, print A4 resi ke PDF"
    },
    filterClient: {
      title: "Klien",
      clientPlaceholder: "Masukkan & pilih nama/alias/kode klien cabang",
      clientMandatory: "Nama klien wajib diisi.",
      filter: {
        title: "Filter pencarian klien",
        originLabel: "Kota asal klien (3LC)",
        originPlaceholder: "Masukkan & pilih kota asal klien (3LC)",
        serviceTypeLabel: "Tipe layanan pengiriman",
        serviceTypePlaceholder: "Pilih tipe layanan pengiriman"
      },
      list: {
        title: "Daftar klien",
        searchPlaceholder: "Cari berdasarkan nama klien",
        clientName: "Nama klien",
        clientAlias: "Alias",
        clientOrigin: "Kota asal",
        clientType: "Tipe klien",
        clientServiceType: "Layanan pengiriman",
        clientCode: "Kode klien"
      },
      notFound: {
        title: "Pencarian klien tidak ditemukan",
        subTitle: "Cek kata kunci & coba kembali."
      }
    }
  },
  edit: "Ubah",
  "Station admin": "Station admin",
  handover: {
    manifest: {
      destinationCity: "Kota tujuan",
      consolidatorName: "Nama konsolidator",
      handoverTo: "Diserahkan ke",
      handoverDate: "Tanggal dibuat",
      totalStt: "Total STT",
      admin: "Station admin",
      operationSupervisor: "Operations supervisor",
      totalSTT: "Total STT",
      totalPieces: "Total koli",
      pieces: "Total\nkoli",
      totalGrossWeight: "Total berat kotor",
      totalDimensionWeight: "Total berat dimensi",
      serviceType: "Produk",
      commodity: "Komoditas",
      grossWeight: "Berat\nkotor",
      dimensionWeight: "Berat\ndimensi",
      origin: "Origin",
      dest: "Dest.",
      note: "Catatan",
      stationAdmin: "Station Admin",
      courier: "Kurir",
      operationsSupervisor: "Operations Supervisor"
    },
    update: {
      handoverTo: {
        title: "Diserahkan ke",
        placeholder: "Ketik atau pilih Vendor/Partner"
      },
      vendorName: {
        title: "Vendor Internal",
        placeholder: "Tulis nama vendor..."
      },
      sttNumber: {
        title: "No. STT",
        label: "Contoh : 99LP1234567890123/88-22-12345678",
        placeholder: "Masukan No. STT atau Scan Barcode/QR Code"
      },
      add: "Tambah",
      sttInfo: {
        totalStt: "Total STT",
        totalPieces: "Total Koli",
        totalGrossWeight: "Total Berat Kotor",
        totalDimensionWeight: "Total Berat Dimensi",
        delete: "Hapus",
        process: "Process"
      },
      table: {
        noRef: "No. Referensi",
        product: "Produk",
        commodity: "Komoditas",
        pieces: "Total Koli",
        weight: "Berat Kotor",
        dimension: "Berat Dimensi"
      },
      onUpdate: {
        titleSuccess: "Perubahan Status Berhasil !",
        titleFailed: "Perubahan Status Gagal !",
        messageSuccess: "Status STT berhasil diupdate menjadi Handover.",
        messagePartial:
          "Beberapa status STT berhasil diupdate menjadi Handover, namun terdapat kegagalan pada beberapa STT. Silahkan download untuk mengetahui kesalahan.",
        messageFailed: "Perubahan status Handover gagal dibuat.",
        noSttSuccess: "No. STT Sukses",
        noSttFailed: "No. STT Gagal"
      },
      leave: {
        title: "Yakin ingin keluar?",
        message:
          "Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini.",
        textSuccess: "Keluar",
        textCancel: "Kembali"
      },
      confirmation: {
        title: "Konfirmasi Pembuatan",
        message: "Pastikan kembali, seluruh detail STT sudah benar dan sesuai.",
        textSuccess: "Process",
        textCancel: "Kembali"
      },
      removePieces: {
        title: "Hapus Barang",
        message:
          "Masukan No. STT atau Scan Barcode/QR Code untuk <br /> barang yang ingin dihapus dari daftar Handover.",
        errorCaption: "No. STT tidak ditemukan/sudah terhapus",
        removed: "Terhapus",
        delete: "Hapus",
        cancel: "Batal"
      },
      process: {
        update: "Update Handover",
        print: "Update Handover & Print PDF"
      }
    },
    list: {
      searchId: "Cari ID Manifest",
      searchSubConsole: "Pilih Sub Consolidator",
      update: "Update Handover",
      table: {
        idManifest: "ID Manifest",
        handoverTo: "Diserahkan ke",
        stt: "Total STT",
        pieces: "Total Koli",
        weight: "Total Gross Weight",
        dimension: "Total Volume Weight",
        date: "Tanggal Handover",
        printSummary: "Print Summary",
        download: "Download Excel"
      }
    }
  },
  "Shipment id tidak dapat digunakan": "Shipment id tidak dapat digunakan"
};
