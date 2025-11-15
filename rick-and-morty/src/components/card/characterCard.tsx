import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
// import { useNavigate } from 'react-router';


const CharacterCard = ({id, name, image}: {id: number, name?: string, image?: string}) => {

  // const navigate = useNavigate();

  const handleClick = () => {
    console.log(id);
  };


  return (
    <>
      <Card sx={{ maxWidth: 345 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="200"
            image={image}
            alt={name}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {name}
            </Typography>
          </CardContent>
        </CardActionArea>
        <CardActions>
          <Button
            onClick={handleClick}
            size="small"
            color="primary"
          >
            Mais
          </Button>
        </CardActions>
      </Card>
    </>
    
  );
}

export default CharacterCard
