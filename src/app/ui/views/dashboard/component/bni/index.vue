<template>
  <div
    ref="modal"
    tabindex="0"
    @keyup.esc="closeDialog"
    v-if="modelValue"
    @click.self="closeDialog"
    class="justify-center items-center flex bg-overlay fixed inset-0 z-50"
  >
    <div
      style="height: 42rem"
      class="relative bg-white text-gray-lp-300 max-w-full flex-col flex rounded-lg"
    >
        <div class="flex flex-no-wrap h-full overflow-auto content-scroll">
            <div class="w-1030px relative rounded rounded-l-lg">
                <div class="relative">
                    <Icons 
                        name="icon-x" 
                        class="text-white cursor-pointer absolute"
                        style="top: 1.5rem; right: 1.5rem;"
                        width="24"
                        height="24"
                        @click="closeDialog"
                    />
                    <img
                        class="mx-auto object-cover"
                        src="@/app/ui/assets/images/banner-bni-pop-up.webp"
                        alt="lion"
                    />
                </div>
                <div class="flex flex-col md:flex-row p-5">
                    <div class="w-12/12 md:w-6/12">
                        <p class="text-16px font-bold">
                            Usaha Maju dengan BNI KUR (Kredit Usaha Rakyat)
                        </p>
                        <p class="text-12px mt-3">
                            BNI KUR dapat memberikan pembiayaan untuk usaha Anda yang <br>belum memiliki agunan sesuai persyaratan Bank. Solusi ini cocok untuk:
                        </p>
                        <ul class="text-12px list-disc ml-5">
                            <li>Calon debitur Usaha Mikro, Kecil, Menengah yang merupakan <br>Mitra Lion Parcel</li>
                            <li>Telah memiliki kerjasama dengan Lion Parcel > 6 (enam) bulan</li>
                            <li>Mitra Lion Parcel dengan klasifikasi Diamond/Platinum/Gold/Silver</li>
                            <li>Pensiunan Pegawai Negeri Sipil, TNI, dan Kepolisian atau yang <br>telah memasuki masa pensiun</li>
                            <li>Bukan Aparatur Sipil Negara (ASN), TNI, dan POLRI</li>
                        </ul>
                        <p class="text-16px font-bold mt-5">
                            Keunggulan
                        </p>
                        <ul class="text-12px list-disc ml-5">
                            <li>Proses kredit lebih sederhana, cepat dan suku bunga yang <br>ringan</li>
                            <li>Suku bunga mulai dari 6% eff p.a</li>
                            <li>Dapat digunakan untuk menambah modal kerja usaha dan <br>kredit investasi</li>
                            <li>Jangka waktu pengembalian hingga 5 (lima) tahun</li>
                            <li>Jaringan BNI tersebar di seluruh Indonesia</li>
                        </ul>
                        <p class="text-16px font-bold mt-5">
                            Persyaratan Umum
                        </p>
                        <ul class="text-12px list-disc ml-5">
                            <li>Tidak sedang menerima fasilitas kredit usaha/produktif dari <br>perbankan lain dan atau Pemerintah (kecuali KUR di BNI)</li>
                            <li>Pengalaman di bidang usaha minimal 6 (enam) bulan</li>
                            <li>Minimal usia 21 tahun/sudah menikah</li>
                            <li>Tidak masuk di daftar hitam Bank Indonesia & tidak tercatat <br>sebagai debitur macet/bermasalah</li>
                        </ul>
                    </div>
                    <div class="w-12/12 md:w-6/12">
                        <ul class="text-12px list-disc ml-5">
                            <li>Dapat sedang menerima kredit KUR di BNI dan/atau kredit <br>konsumtif (KPR, leasing kendaraan, kartu kredit dan resi gudang) <br>dengan kolektibilitas lancar.</li>
                        </ul>
                        <p class="text-16px font-bold mt-2">
                            Detail Kredit Usaha Rakyat (KUR)
                        </p>
                        <div class="mt-3 pr-3 pb-3 border shadow-md drop-shadow-md rounded-md">
                            <div class="grid grid-cols-4 gap-2">
                                <div></div>
                                <div class="bg-gray-lp-400 text-black-lp-100 text-7px p-2 font-bold rounded-b-md text-center">
                                    KUR SUPER MIKRO
                                </div>
                                <div class="bg-gray-lp-400 text-black-lp-100 text-7px p-2 font-bold rounded-b-md text-center">
                                    KUR MIKRO
                                </div>
                                <div class="bg-gray-lp-400 text-black-lp-100 text-7px p-2 font-bold rounded-b-md text-center">
                                    KUR KECIL
                                </div>
                            </div>
                            <div class="grid grid-cols-4 gap-2 mt-2">
                                <div class="bg-gray-lp-400 text-black-lp-100 text-7px font-bold py-1.5 rounded-r-md text-center">
                                    Maksimum
                                </div>
                                <div class="bg-gray-lp-1000 text-black-lp-300 text-7px py-1.5 rounded-md text-center">
                                    s.d Rp10 Juta
                                </div>
                                <div class="bg-gray-lp-1000 text-black-lp-300 text-7px py-1.5 rounded-md text-center">
                                    >10 Juta s.d 100 Juta
                                </div>
                                <div class="bg-gray-lp-1000 text-black-lp-300 text-7px py-1.5 rounded-md text-center">
                                    >100 Juta s.d 500 Juta
                                </div>
                            </div>
                            <div class="grid grid-cols-4 gap-2 mt-2">
                                <div class="bg-gray-lp-400 text-black-lp-100 text-7px font-bold py-1.5 rounded-r-md text-center">
                                    Jangka Waktu
                                </div>
                                <div class="bg-gray-lp-1000 text-black-lp-300 text-7px py-1.5 rounded-md text-center col-span-2">
                                    KMK (Kredit Modal Kerja) s.d 3 Tahun - Kredit Investasi (KI) s.d 5 Tahun
                                </div>
                                <div class="bg-gray-lp-1000 text-black-lp-300 text-7px py-1.5 rounded-md text-center">
                                    KMK s.d 4 Tahun - KI s.d 5 Tahun
                                </div>
                            </div>
                            <div class="grid grid-cols-4 gap-2 mt-2">
                                <div class="bg-gray-lp-400 text-black-lp-100 text-7px font-bold py-1.5 rounded-r-md text-center">
                                    Syarat
                                </div>
                                <div class="bg-gray-lp-1000 text-black-lp-300 text-7px py-1.5 rounded-md text-center col-span-3">
                                    E-KTP, NPWP (KUR > 50 Juta); KK; Surat Ijin Usaha atau Surat Keterangan Usaha dr Kecamatan/Kelurahan
                                </div>
                            </div>
                            <div class="grid grid-cols-4 gap-2 mt-2">
                                <div class="bg-gray-lp-400 text-black-lp-100 text-7px font-bold py-1.5 rounded-r-md text-center">
                                    Jaminan
                                </div>
                                <div class="bg-gray-lp-1000 text-black-lp-300 text-7px py-1.5 rounded-md text-center">
                                    Tidak Diwajibkan
                                </div>
                                <div class="bg-gray-lp-1000 text-black-lp-300 text-7px py-1.5 rounded-md text-center">
                                    Tidak Diwajibkan
                                </div>
                                <div class="bg-gray-lp-1000 text-black-lp-300 text-7px py-1.5 rounded-md text-center">
                                    Disesuaikan dg Ketentuan BNI
                                </div>
                            </div>
                        </div>
                        <p class="text-16px font-bold mt-2">
                            Nilai Pinjaman
                        </p>
                        <TableBni />
                        <div class="flex flex-row float-right">
                            <lp-button
                                title="Ajukan Nanti"
                                text-color="red-lp-100"
                                color="red-lp-100"
                                class="mr-2"
                                outline
                                @click="closeDialog"
                            />
                            <lp-button
                                title="Ajukan Sekarang"
                                text-color="white"
                                color="red-lp-100"
                                @click="registerNow"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import TableBni from "./table.vue";

@Options({
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      type: Boolean,
    },
  },
  components: {
    TableBni
  },
})
export default class BniKurModal extends Vue {
  props: any = this.$props;
  closeDialog() {
    this.$emit("update:modelValue", false);
  }

  registerNow() {
    window.open("https://kreditkecil-program.bni.co.id/pengajuan-produk?m=AGy1F6z5HaLiNEmP36", "_blank", "", true);
  }
}
</script>

