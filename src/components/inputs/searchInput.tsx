import { InputAdornment, TextField } from "@mui/material"
import SearchIcon from '@mui/icons-material/Search';

interface SearchInputProps {
    value : string;
    onChange : (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchInput = ( props : SearchInputProps ) => {
    return (
        <>
            <TextField
                hiddenLabel
                variant="outlined"
                placeholder="Cari produk dan lainnya"
                fullWidth
                value={props.value}
                onChange={props.onChange}
                slotProps={{
                    input: {
                        startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
                        endAdornment: <InputAdornment position="start">Cari</InputAdornment>,
                    },
                }}
            />
        </>
    )
}

export default SearchInput