import { Box } from '@mui/material'
import Columns from './Columns/Columns'


function ListColumns() {

  return (
    <div>
      <Box sx={{
        bgcolor: 'inherit',
        width: '100%',
        height: '100%',
        display: 'flex',
        overflowX: 'auto',
        overflowY: 'hidden',
        '&::-webkit-scrollbar-track':{ m:2 }
      }}>

        <Columns/>
        <Columns/>

      </Box>
    </div>
  )
}

export default ListColumns
