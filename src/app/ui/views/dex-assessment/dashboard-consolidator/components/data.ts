export const sortOptions = [
    {
        name: "Urutkan",
        sortBy: "",
        orderBy: "",
        value: ""
    },
    {
        name: "Total DEX Tertinggi",
        sortBy: "desc",
        orderBy: "total_dex",
        value: "total_dex_desc"
    },
    {
        name: "Total DEX Invalid Tertinggi",
        sortBy: "desc",
        orderBy: "total_invalid",
        value: "total_invalid_desc"
    },
    {
        name: "Total DEX Invalid Sanggah Ditolak Tertinggi",
        sortBy: "desc",
        orderBy: "total_rejected",
        value: "total_rejected_desc"
    },
    {
        name: "Total DEX Terendah",
        sortBy: "asc",
        orderBy: "total_dex",
        value: "total_dex_asc"
    },
    {
        name: "Total DEX Invalid Terendah",
        sortBy: "asc",
        orderBy: "total_invalid",
        value: "total_invalid_asc"
    },
    {
        name: "Total DEX Invalid Sanggah Ditolak Terendah",
        sortBy: "asc",
        orderBy: "total_rejected",
        value: "total_rejected_asc"
    }
]

export const statusOptions = [
    {
        name: "Pilih status DEX",
        value: ""
    },
    {
        name: "DEX Valid",
        value: "total_valid"
    },
    {
        name: "DEX Invalid",
        value: "total_invalid"
    },
    {
        name: "DEX invalid sanggah diajukan",
        value: "total_requested"
    },
    {
        name: "DEX Invalid Sanggah Disetujui",
        value: "total_approved"
    },
    {
        name: "DEX Invalid Sanggah Ditolak",
        value: "total_rejected"
    }
]