import { SearchBar } from "../components/SearchBar/SearchBar";
import {
  CircularProgress,
  Typography,
  Box,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import { useWeather } from "../hooks/useWeather";
import type { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from "react";

export const Home = () => {
  const { weather, loading, error, fetchWeather } = useWeather();

  const styles = {
    container: {
      textAlign: "center",
      mt: 5,
      px: 2,
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f5f7fa 0%, #e4efe9 100%)",
      padding: "20px",
    },
    title: {
      fontWeight: 700,
      color: "#1976d2",
      mb: 3,
    },
    card: {
      mt: 4,
      mx: "auto",
      maxWidth: 500,
      p: 3,
      borderRadius: 4,
      boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      background: "linear-gradient(145deg, #ffffff, #f0f8ff)",
      transition: "transform 0.3s, box-shadow 0.3s",
      "&:hover": {
        transform: "translateY(-5px)",
        boxShadow: "0 12px 25px rgba(0,0,0,0.15)",
      },
    },
    section: {
      mb: 2,
      textAlign: "left",
    },
    gridContainer: {
      display: "grid",
      gridTemplateColumns: "repeat(2, 1fr)",
      gap: 1.5,
      mt: 1,
    },
    weatherIcon: {
      fontSize: "1.2rem",
      marginRight: "8px",
      verticalAlign: "middle",
    },
    highlightText: {
      fontWeight: 600,
      color: "#1976d2",
    },
    errorText: {
      color: "#d32f2f",
      mt: 2,
      fontWeight: 500,
    },
  };

  return (
    <Box sx={styles.container}>
      <Typography variant="h3" sx={styles.title}>
        ⛅ Weather App
      </Typography>
      <SearchBar onSearch={fetchWeather} />
      {loading && <CircularProgress sx={{ mt: 4 }} color="primary" />}
      {error && (
        <Typography sx={styles.errorText}>{error}</Typography>
      )}
      {weather && (
        <Card sx={styles.card}>
          <CardContent>
            <Typography variant="h5" gutterBottom sx={styles.highlightText}>
              {weather.name}, {weather.sys?.country}
            </Typography>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Lat: {weather.coord?.lat.toFixed(2)}, Lon: {weather.coord?.lon.toFixed(2)}
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Box sx={styles.section}>
              <Typography variant="h6" gutterBottom>
                <span style={styles.weatherIcon}>🌡</span>
                Temperature: <span style={styles.highlightText}>{(weather.main?.temp - 273.15).toFixed(1)}°C</span>
              </Typography>
              <Box sx={styles.gridContainer}>
                <Typography>
                  <span style={styles.weatherIcon}>🔥</span>
                  Feels Like: {(weather.main?.feels_like - 273.15).toFixed(1)}°C
                </Typography>
                <Typography>
                  <span style={styles.weatherIcon}>❄️</span>
                  Min: {(weather.main?.temp_min - 273.15).toFixed(1)}°C
                </Typography>
                <Typography>
                  <span style={styles.weatherIcon}>☀️</span>
                  Max: {(weather.main?.temp_max - 273.15).toFixed(1)}°C
                </Typography>
                <Typography>
                  <span style={styles.weatherIcon}>💧</span>
                  Humidity: {weather.main?.humidity}%
                </Typography>
              </Box>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={styles.section}>
              <Typography variant="h6" gutterBottom>
                <span style={styles.weatherIcon}>🌫</span>
                Conditions:
              </Typography>
              {weather.weather?.map((w: { main: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; description: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, index: Key | null | undefined) => (
                <Typography key={index} sx={{ ml: 2 }}>
                  • {w.main} ({w.description})
                </Typography>
              ))}
            </Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={styles.gridContainer}>
              <Typography>
                <span style={styles.weatherIcon}>🌬</span>
                Wind: {weather.wind?.speed} m/s
              </Typography>
              <Typography>
                <span style={styles.weatherIcon}>🧭</span>
                Direction: {weather.wind?.deg}°
              </Typography>
              <Typography>
                <span style={styles.weatherIcon}>👁</span>
                Visibility: {(weather.visibility / 1000).toFixed(1)} km
              </Typography>
              <Typography>
                <span style={styles.weatherIcon}>☁️</span>
                Clouds: {weather.clouds?.all}%
              </Typography>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={styles.section}>
              <Typography>
                <span style={styles.weatherIcon}>🌅</span>
                Sunrise: {new Date(weather.sys?.sunrise * 1000).toLocaleTimeString()}
              </Typography>
              <Typography>
                <span style={styles.weatherIcon}>🌇</span>
                Sunset: {new Date(weather.sys?.sunset * 1000).toLocaleTimeString()}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};
