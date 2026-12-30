import Card from './Card/Card'
import Box from '@mui/material/Box'


export default function ListCards() {
  return (
    <Box sx={{
      p: '0 5px',
      m: '0 5px',
      display:'flex',
      flexDirection: 'column',
      gap:1,
      overflowX: 'hidden',
      overflowY: 'auto',
      maxHeight: (theme) => `calc(${theme.trello.boardContentHeight}
           - ${theme.spacing(5)}
            - ${(theme) => theme.trello.columnHeaderHeight}
             - ${(theme) => theme.trello.columnFooterHeight} )`,
      // Custom Card List scrollbar (source: WebKit ::-webkit-scrollbar)
      '&::-webkit-scrollbar-thumb': {
        backgroundColor: '#ced0da',
        borderRadius: '8px'
      },
      '&::-webkit-scrollbar-thumb:hover': {
        backgroundColor: '#bfc2cf'
      }

    }}>

      <Card/>
      <Card temporaryHideMedia/>
      <Card temporaryHideMedia/>
      <Card temporaryHideMedia/>
      <Card temporaryHideMedia/>
      <Card temporaryHideMedia/>
      <Card temporaryHideMedia/>
      <Card temporaryHideMedia/>
      <Card temporaryHideMedia/>
      <Card temporaryHideMedia/>
      <Card temporaryHideMedia/>

    </Box>
  )
}
