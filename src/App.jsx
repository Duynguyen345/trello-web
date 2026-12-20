import AccessAlarmIcon from '@mui/icons-material/AccessAlarm'
import ThreeDRotation from '@mui/icons-material/ThreeDRotation'
import HomeIcon from '@mui/icons-material/Home'
import { pink, red } from '@mui/material/colors'
import Typography from '@mui/material/Typography'

import Button from '@mui/material/Button'


function App() {


  return (
    <>
      <Typography variant="h6" color={'text.secondary'} component="h5" sx={{ mb: 2 }}>


          Material UI Vite.js example
      </Typography>

      <div>TuanDuyDev</div>
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>
      <AccessAlarmIcon/>
      <ThreeDRotation/>
      <HomeIcon />
      <HomeIcon color="primary" />
      <HomeIcon color="secondary" />
      <HomeIcon color="success" />
      <HomeIcon color="action" />
      <HomeIcon color="disabled" />
      <HomeIcon sx={{ color: pink[100] }} />
    </>
  )
}

export default App
