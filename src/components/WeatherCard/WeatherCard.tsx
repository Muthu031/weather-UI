import { Card, CardContent, Typography} from '@mui/material';
import { motion } from 'framer-motion';

interface WeatherCardProps {
  city: string;
  temp: number;
  condition: string;
}

export const WeatherCard = ({ city, temp, condition }: WeatherCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <Card sx={{ maxWidth: 300, mx: 'auto', mt: 4, p: 2, borderRadius: 3, boxShadow: 4 }}>
      <CardContent>
        <Typography variant="h5" align="center">{city}</Typography>
        <Typography variant="h3" align="center">{temp}°C</Typography>
        <Typography variant="subtitle1" align="center">{condition}</Typography>
      </CardContent>
    </Card>
  </motion.div>
);
