import { Box, Grid, Link, Tab, Tabs, Typography } from "@mui/material"
import { useState } from "react";
import TabPanel from "../../tab/TabPanel";

const Footer = () => {
    const [tabIndex, setTabIndex] = useState(0);

    const tabList = [
        {
        label: "Promo",
        listItem: [
            {
                name : "Bebas Ongkir",
                url : "https://example.com/bebas-ongkir"
            },
            {
                name : "Diskon Hingga 50%",
                url : "https://example.com/diskon-50"
            },
            {
                name : "Flash Sale",
                url : "https://example.com/flash-sale"
            }
        ]
    }, {
        label: "Tiket Pesawat",
        listItem: [
            {
                name : "Promo Tiket Pesawat",
                url : "https://example.com/promo-tiket-pesawat"
            },
            {
                name : "Diskon Hingga 70%",
                url : "https://example.com/diskon-70"
            },
            {
                name : "Flash Sale",
                url : "https://example.com/flash-sale"
            }
        ]
    }, {
        label: "Tiket Kereta",
        listItem: [
            {
                name : "Promo Tiket Kereta",
                url : "https://example.com/promo-tiket-kereta"
            },
            {
                name : "Diskon Hingga 60%",
                url : "https://example.com/diskon-60"
            },
            {
                name : "Flash Sale",
                url : "https://example.com/flash-sale"
            }
        ]
    }, {
        label: "Hotel",
        listItem: [
            {
                name : "Promo Hotel",
                url : "https://example.com/promo-hotel"
            },
            {
                name : "Diskon Hingga 80%",
                url : "https://example.com/diskon-80"
            },
            {
                name : "Flash Sale",
                url : "https://example.com/flash-sale"
            }
        ]
    }, {
        label: "Kartu Prakerja",
        listItem: [
            {
                name : "Promo Kartu Prakerja",
                url : "https://example.com/promo-kartu-prakerja"
            },
            {
                name : "Diskon Hingga 50%",
                url : "https://example.com/diskon-50"
            },
            {
                name : "Flash Sale",
                url : "https://example.com/flash-sale"
            }
        ]
    }, {
        label: "Food & Voucher",
        listItem: [
            {
                name : "Promo Food & Voucher",
                url : "https://example.com/promo-food-voucher"
            },
            {
                name : "Diskon Hingga 90%",
                url : "https://example.com/diskon-90"
            },
            {
                name : "Flash Sale",
                url : "https://example.com/flash-sale"
            }
        ]
    }, {
        label: "Produk Digital",
        listItem: [
            {
                name : "Promo Produk Digital",
                url : "https://example.com/promo-produk-digital"
            },
            {
                name : "Diskon Hingga 40%",
                url : "https://example.com/diskon-40"
            },
            {
                name : "Flash Sale",
                url : "https://example.com/flash-sale"
            }
        ]
    }, {
        label: "Fintech",
        listItem: [
            {
                name : "Promo Fintech",
                url : "https://example.com/promo-fintech"
            },
            {
                name : "Diskon Hingga 30%",
                url : "https://example.com/diskon-30"
            },
            {
                name : "Flash Sale",
                url : "https://example.com/flash-sale"
            }
        ]
    }, {
        label: "Program Amal",
        listItem: [
            {
                name : "Promo Program Amal",
                url : "https://example.com/promo-program-amal"
            },
            {
                name : "Diskon Hingga 100%",
                url : "https://example.com/diskon-100"
            },
            {
                name : "Flash Sale",
                url : "https://example.com/flash-sale"
            }
        ]
    }, {
        label: "Blog",
        listItem: [
            {
                name : "Artikel Terbaru",
                url : "https://example.com/artikel-terbaru"
            },
            {
                name : "Tips & Trik",
                url : "https://example.com/tips-trik"
            },
            {
                name : "Berita Terkini",
                url : "https://example.com/berita-terkini"
            }
        ]
    }]

    return (
        <>
            <Grid container justifyContent={'center'} alignItems={'center'}
                sx={{

                }}
            >
                <Grid size={12}
                    sx={{

                    }}>
                    <Typography variant="h5" component="h2"
                        sx={{
                            fontWeight: "bold",
                            paddingX: 5,
                            paddingY: 3
                        }}>
                        Cari Semua Kebutuhan Anda di Sini
                    </Typography>
                </Grid>
                <Grid size={12} justifyContent={'center'} alignItems={'center'}
                    sx={{
                        
                    }}>
                    <Tabs value={tabIndex} onChange={(event, newValue) => setTabIndex(newValue)} variant="scrollable" scrollButtons="auto">
                        {tabList.map((tab, index) => (
                            <Tab key={index} label={tab.label} />
                        ))}
                    </Tabs>
                    {tabList.map((tab, index) => (
                        <TabPanel key={index} value={tabIndex} index={index}>
                            <Grid container key={index} justifyContent={'flex-start'} alignItems={'center'} spacing={2} direction={'row'}
                            sx={{ paddingX: 5 }}>
                            {tab.listItem.map((item, itemIndex) => (
                                <Grid key={itemIndex} size={3}>
                                <Typography key={itemIndex} variant="body1" component="p">
                                    <Link href={item.url} target="_blank" rel="noopener noreferrer"
                                    sx={{ 
                                        textDecoration: "none",
                                        color: "gray",
                                        "&:hover": {
                                            color: "green",
                                            textDecoration: "underline"
                                        },
                                    }}
                                    >
                                        {item.name}
                                    </Link>
                                </Typography>
                                </Grid>
                            ))}
                            </Grid>
                        </TabPanel>
                    ))}
                    
                </Grid>
            </Grid>
        </>
    )
}

export default Footer