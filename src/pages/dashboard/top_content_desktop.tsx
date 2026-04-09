import { Box, Button, Card, CardContent, Grid, Tab, Tabs, TextField, Typography } from "@mui/material"
import Carousel from "../../components/carousel/carousel"
import { useEffect, useState } from "react";
import TabPanel from "../../components/tab/TabPanel";
import { retry } from "@reduxjs/toolkit/query";

const TopContentDesktop = () => {
    const [activeTab, setActiveTab] = useState(0);
    // const [state, setState] = useState({
    //     carouselItems: [],
    //     popularCategories: [],
    //     topUpOptions: [
    //         {
    //             pulsa: {
    //                 nomor: "",
    //                 provider: "",
    //                 listNominal: [
    //                     { nominal: 5000, price: 5500 },
    //                     { nominal: 10000, price: 10500 },
    //                     { nominal: 20000, price: 20500 },
    //                 ],
    //                 selectedNominal: null
    //             }
    //         },
    //     ]
    // });
    const panelPhoneInitialState = {
        nomor: "",
        provider: "",
        nominal: null
    }
    const [formPanel, setFormPanel] = useState({
        pulsa: panelPhoneInitialState,
        paket: panelPhoneInitialState,
        listrik: {
            jenis_produk: "",
            id_pelanggan: "",
            nominal: null
        }
    })

    const carouselItems = [
        { imgSrc: "https://img.youtube.com/vi/dQw4w9WgXcQ/0.jpg", url: "/promo1" },
        { imgSrc: "https://img.youtube.com/vi/mJE0ROBWPvY/0.jpg", url: "/promo2" },
        { imgSrc: "https://img.youtube.com/vi/wn05Kgt73HA/0.jpg", url: "/promo3" },
    ];

    const handleChangeFormPanel = (parentField: keyof typeof formPanel, field: string, value: string | number) => {
        setFormPanel((prev) => ({
            ...prev,
            [parentField]: {
                ...prev[parentField],
                [field]: value
            }
        }))
    }

    useEffect(() => {
        // Ambil data coursel, kategori populer, dan top up dari API
    }, [])

    const PanelHandphone = () => {
        return (
            <Grid container spacing={2} alignItems={"flex-end"}>
                <Grid size={5} spacing={1}>
                    <Typography variant="body1" >
                        Nomor Telephone
                    </Typography>
                    <TextField
                        hiddenLabel
                        placeholder="Masukan Nomor"
                        variant="outlined"
                        fullWidth
                        value={0}
                        onChange={(e) => handleChangeFormPanel("pulsa", "nomor", e.target.value)}
                        sx={{
                            "& .MuiOutlinedInput-input": {
                                height: 10,
                            },
                        }}
                    />

                </Grid>
                <Grid size={5} spacing={1}>
                    <Typography variant="body1">
                        Pulsa Pascabayar
                    </Typography>
                    <TextField
                        hiddenLabel
                        placeholder="Masukan Nomor"
                        variant="outlined"
                        fullWidth
                        value={0}
                        sx={{
                            "& .MuiOutlinedInput-input": {
                                height: 10,
                            },
                        }}
                    />
                </Grid>
                <Grid size={2}>
                    <Button variant="contained" fullWidth onClick={() => console.log("Beli Pulsa")}
                        sx={{
                            height: 40
                        }}
                    >
                        Beli
                    </Button>

                </Grid>
            </Grid>
        )
    }

    return (
        <Grid container direction="column" alignItems="center" justifyContent="flex" spacing={2}>
            <Grid size={12}>
                <Carousel
                    items={carouselItems}
                />
            </Grid>
            <Card
                sx={{ width: "100%", borderRadius: 4 }}
            >
                <CardContent>
                    <Grid container spacing={2} sx={{ width: "100%" }}>
                        {/* Banner */}
                        <Grid size={6}
                        >
                            <Typography variant="h5" component="h2"
                                sx={{
                                    marginBottom: 2,
                                    fontWeight: "bold"
                                }}
                            >
                                Kategori Populer
                            </Typography>
                            {/* <Box component="img" src="https://img.youtube.com/vi/wn05Kgt73HA/0.jpg" alt="Banner"
                                sx={{
                                    width: "100%",
                                    height: "137px",
                                    objectFit: "cover",
                                    borderRadius: 4
                                }}
                            /> */}
                            <Carousel
                                items={carouselItems}
                                height={150}
                            />
                        </Grid>

                        {/* Top up */}
                        <Grid size={6}>
                            <Typography variant="h5" component="h2"
                                sx={{
                                    marginBottom: 2
                                }}
                            >
                                Top Up & Tagihan
                            </Typography>
                            <Tabs value={activeTab} onChange={(event, newValue) => setActiveTab(newValue)} variant="scrollable" scrollButtons="auto">
                                <Tab label="Pulsa" onClick={() => console.log("Pulsa")} />
                                <Tab label="Paket Data" onClick={() => console.log("Paket Data")} />
                                <Tab label="Listrik" onClick={() => console.log("Listrik")} />
                                <Tab label="Roaming" onClick={() => console.log("Roaming")} />
                            </Tabs>
                            <TabPanel value={activeTab} index={0}>
                                <PanelHandphone />
                            </TabPanel>
                            <TabPanel value={activeTab} index={1}>
                                <Typography variant="body1" component="p">
                                    Content for Paket Data
                                </Typography>
                            </TabPanel>
                            <TabPanel value={activeTab} index={2}>
                                <Typography variant="body1" component="p">
                                    Content for Listrik
                                </Typography>
                            </TabPanel>
                        </Grid>

                    </Grid>

                </CardContent>
            </Card>

            {/* Kategori */}
            <Grid size={12}>

            </Grid>
        </Grid>
    )
}

export default TopContentDesktop