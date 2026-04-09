import { Box } from "@mui/material";

interface TabPanelProps {
    children?: React.ReactNode;
    index: number | string;
    value: number | string;
    other?: any;
}

const TabPanel = (props: TabPanelProps) => {
        const { children, value, index, ...other } = props;

        return (
            <div
                role="tabpanel"
                hidden={value !== index}
                {...other}
            >
                {value === index && (
                    <Box sx={{ p: 2 }}>
                        {children}
                    </Box>
                )}
            </div>
        );
    }


    export default TabPanel;