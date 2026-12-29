import Typography from '@mui/material/Typography'
import { Card as MuiCard } from '@mui/material'
import Button from '@mui/material/Button'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'

import CardMedia from '@mui/material/CardMedia'
import GroupIcon from '@mui/icons-material/Group'
import CommentRoundedIcon from '@mui/icons-material/CommentRounded'
import AttachmentRoundedIcon from '@mui/icons-material/AttachmentRounded'

function Card({ temporaryHideMedia }) {
  if (temporaryHideMedia) {
    return (
      <MuiCard sx={{
        cursor: 'pointer',
        boxShadow: '0 1px 1px rgba(0,0,0,0.2)',
        overflow: 'unset'
      }}>

        <CardContent sx={{ p: 1.5, '&:last-child': { p:1.5 } }}>
          <Typography >
        Card test 01
          </Typography>

        </CardContent>

      </MuiCard>
    )
  }
  return (

    <MuiCard sx={{
      cursor: 'pointer',
      boxShadow: '0 1px 1px rgba(0,0,0,0.2)',
      overflow: 'unset'
    }}>
      <CardMedia
        sx={{ height: 140 }}
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnSCMthVWtna53Q7p0pmmzT-3SOuXsHKU4xGeU4T1oIA&s=10"
        title="Shin-chan"
      />
      <CardContent sx={{ p: 1.5, '&:last-child': { p:1.5 } }}>
        <Typography >
            Shin – Cậu bé bút chì
        </Typography>

      </CardContent>
      <CardActions sx={{ p:'0 4px 8px 4px' }}>
        <Button size="small" startIcon={<GroupIcon/>}>20</Button>
        <Button size="small" startIcon={<CommentRoundedIcon/>}>15</Button>
        <Button size="small" startIcon={<AttachmentRoundedIcon/>}>10</Button>
      </CardActions>
    </MuiCard>

  )
}

export default Card
