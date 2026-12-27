import { Box, Tooltip } from '@mui/material'
import Chip from '@mui/material/Chip'
import DashboardIcon from '@mui/icons-material/Dashboard'
import VpnLockIcon from '@mui/icons-material/VpnLock'
import AddToDriveIcon from '@mui/icons-material/AddToDrive'
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt'
import FilterListIcon from '@mui/icons-material/FilterList'
import Avatar from '@mui/material/Avatar'
import AvatarGroup from '@mui/material/AvatarGroup'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import Button from '@mui/material/Button'
const MENU_STYLES = {
  color: 'white',
  bgcolor: 'transparent',
  border: 'none',
  paddingX: '5px',
  borderRadius: '4px',
  '& .MuiSvgIcon-root':{
    color: 'white'
  },
  '&:hover':{
    bgcolor:'primary.50'
  }
}

function BoardBar() {
  return (
    <Box sx={{
      backgroundColor:'primary',
      width:'100%',
      height: (theme) => theme.trello.boardBarHeight,
      display:'flex',
      alignItems:'center',
      justifyContent:'space-between',
      gap: 2,
      overflowX: 'auto',
      bgcolor: (theme) => (theme.palette.mode ==='dark'?'#34495e':'#1976d2'),
      borderBottom: '1px solid white',
      borderTop: '1px solid #00bfa5',
      paddingX: 2

    }}>
      < Box sx={{ display:'flex', alignItems:'center', gap:2 }}>
        <Chip sx={MENU_STYLES}


          icon={<DashboardIcon />}
          label="DuyNguyenDev MERN Stack Board"
          // clickable
          onClick={() => {}}
        />
        <Chip sx={MENU_STYLES}

          icon={<VpnLockIcon />}
          label="Public/Private Workspace"
          // clickable
          onClick={() => {}}
        />
        <Chip sx={MENU_STYLES}

          icon={<AddToDriveIcon />}
          label="Add To Google Drive"
          // clickable
          onClick={() => {}}
        />
        <Chip sx={MENU_STYLES}

          icon={<ElectricBoltIcon />}
          label="Automation"
          // clickable
          onClick={() => {}}
        />
        <Chip sx={MENU_STYLES}

          icon={<FilterListIcon />}
          label="Filters"
          // clickable
          onClick={() => {}}
        />

      </Box>
      < Box sx={{ display:'flex', alignItems:'center', gap:2 }}>
        <Button
          startIcon={<PersonAddIcon/>}
          variant="outlined"
          sx={{
            color:'white',
            borderColor:'white',
            '&:hover': { borderColor:'white' }

          }}
        >
          Invite
        </Button>

        <AvatarGroup
          max={6}
          total={10}
          sx={{
            gap: '10px',
            '& .MuiAvatar-root':
          {
            width:34,
            height:34,
            fontSize: 16,
            border: 'none',
            cursor:'pointer',
            '&:first-of-type': { bgcolor:'#a4b0be' }

          } }} >
          <Tooltip title='DuyNguyenDev'>
            <Avatar
              alt="DuyNguyenDev"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzCcl4lSeZv46yMqcoMbm_D0G9yKNEl9Wr1tN_5tNgwA&s=10" />
          </Tooltip>
          <Tooltip title='DuyNguyenDev'>
            <Avatar
              alt="DuyNguyenDev"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQXaPZyUciAmLOl7yU33NhUo56YJ4qYlEYDElAf6SQUw&s=10" />
          </Tooltip>
          <Tooltip title='DuyNguyenDev'>
            <Avatar
              alt="DuyNguyenDev"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Ugn3faMpxWYVTnTLIoNtPUHuxYVtUvsWNtQTTgfXKw&s=10" />
          </Tooltip>#
          <Tooltip title='DuyNguyenDev'>
            <Avatar
              alt="DuyNguyenDev"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTofXlfJIRRtFGZGkUIrAWGzwNTqckM4WZ7TS7foPndTA&s=10" />
          </Tooltip>
          <Tooltip title='DuyNguyenDev'>
            <Avatar
              alt="DuyNguyenDev"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrFCfzG29G9xtGZnAaBcIikPFZ5-ZeEB5UyQheXQF2Ow&s=10" />
          </Tooltip>


        </AvatarGroup>
      </Box>

    </Box>
  )
}

export default BoardBar
