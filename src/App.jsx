import { FormControl, InputGroup, Container, Button, Row, Card, } from "react-bootstrap";
import { useState, useEffect } from "react";
import './App.css'
const clientId = import.meta.env.VITE_CLIENT_ID;
const clientSecret = import.meta.env.VITE_CLIENT_SECRET;

function App() {
  const [searchInput, setSearchInput] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [albums, setAlbums] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    let authParams = {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials&client_id=" + clientId + "&client_secret=" + clientSecret,
    };

    fetch("https://accounts.spotify.com/api/token", authParams)
      .then((result) => result.json())
      .then((data) => {
        setAccessToken(data.access_token);
      });
  }, []);

  async function search() {
    if (!accessToken) {
      console.log("No access token yet");
      return;
    }

    let artistParams = {
      method: "GET",
      headers: {
        Authorization: "Bearer " + accessToken,
      },
    };

    //Get Artist
    const artistId = await fetch(
      "https://api.spotify.com/v1/search?q=" + searchInput + "&type=artist", artistParams)
      .then((result) => result.json())
      .then((data) => {
        if (!data.artists.items.length) {
          console.log("No artist found");
          return null;
        }
        return data.artists.items[0].id;
      });

    if (!artistId) return;

    console.log("Search Input: " + searchInput);
    console.log("Artist ID: " + artistId);

    //Get Albums
    let allAlbums = [];
    let url = `https://api.spotify.com/v1/artists/${artistId}/albums?include_groups=album`;

    while (url) {
      const response = await fetch(url, artistParams);

      if (!response.ok) {
        if (response.status === 429) {
          const retryAfter = response.headers.get("Retry-After");
          console.log(`Rate limited. Retrying after ${retryAfter} seconds.`);
        } else {
          console.log("Error fetching albums:", response.status);
        }
        break;
      }

      const data = await response.json();

      allAlbums = [...allAlbums, ...data.items];
      url = data.next; // `next` is null when there are no more pages
    }

    console.log("Total albums fetched:", allAlbums.length);
    setAlbums(allAlbums);
  }

  return (
    <>
      <div style={styles.headerWrapper}>
        <h1 style={styles.headerTitle}>Spotify Album Finder</h1>
        <p style={styles.headerSub}>Search any artist and explore their full discography</p>
      </div>

      <Container>
        <InputGroup>
          <FormControl
            placeholder="Search for Artist"
            type="input"
            aria-label="Search for an Artist"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                search(); //Search Function
              }
            }}
            onChange={(event) => setSearchInput(event.target.value)} //Set Search
            style={{
              width: "300px",
              height: "35px",
              borderWidth: "0px",
              borderStyle: "solid",
              borderRadius: "5px",
              marginRight: "10px",
              paddingLeft: "10px",
              marginBottom: "30px",
            }}
          />

          <Button onClick={search} disabled={!accessToken}>Search</Button>
        </InputGroup>
      </Container>

      <Container>
        <Row
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-around",
            alignContent: "center",
          }}
        >
          {albums.map((album) => {
            const isHovered = hoveredId === album.id;
            return (
              <Card
                key={album.id}
                onMouseEnter={() => setHoveredId(album.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  backgroundColor: "white",
                  margin: "10px",
                  borderRadius: "5px",
                  marginBottom: "30px",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  cursor: "pointer",
                  transform: isHovered ? "translateY(-8px) scale(1.03)" : "translateY(0) scale(1)",
                  boxShadow: isHovered
                    ? "0 16px 40px rgba(30, 215, 96, 0.35)"
                    : "0 4px 15px rgba(0,0,0,0.3)",
                }}
              >
                <Card.Img
                  width={200}
                  src={album.images[0].url}
                  style={{
                    borderRadius: "4%",
                    filter: isHovered ? "brightness(1.1)" : "brightness(0.9)",
                    transition: "filter 0.3s ease",
                  }}
                />
                <Card.Body>
                  <Card.Title
                    style={{
                      whiteSpace: "wrap",
                      fontWeight: "bold",
                      maxWidth: "200px",
                      fontSize: "18px",
                      marginTop: "10px",
                      color: "black",
                    }}
                  >
                    {album.name}
                  </Card.Title>
                  <Card.Text
                    style={{
                      color: "black",
                    }}
                  >
                    Release Date: <br /> {album.release_date}
                  </Card.Text>
                  <Button
                    href={album.external_urls.spotify}
                    style={{
                      backgroundColor: "black",
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "15px",
                      borderRadius: "5px",
                      padding: "10px",
                      transition: "background-color 0.2s ease",
                    }}
                  >
                    Album Link
                  </Button>
                </Card.Body>
              </Card>
            );
          })}
        </Row>
      </Container>
    </>
  );
}

const styles = {
  headerWrapper: {
    //background: "linear-gradient(135deg, #121212 0%, #1a1a2e 60%, #0d0d0d 100%)",
    textAlign: "center",
    padding: "60px 20px 40px",
    marginBottom: "40px",
    borderBottom: "1px solid #1DB954",
  },
  headerTitle: {
    fontFamily: "'Bebas Neue', 'Impact', sans-serif",
    fontSize: "clamp(2.5rem, 7vw, 5rem)",
    letterSpacing: "0.08em",
    color: "#1DB954",
    margin: 0,
    textShadow: "0 0 40px rgba(29, 185, 84, 0.5), 0 2px 4px rgba(0,0,0,0.8)",
  },
  headerSub: {
    fontFamily: "'Courier New', monospace",
    color: "#aaaaaa",
    fontSize: "1rem",
    marginTop: "12px",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
  },
};

export default App
