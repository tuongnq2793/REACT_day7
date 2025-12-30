import axios from "axios";
import { useEffect, useState } from "react";
import { Container, Card, CardContent, CardMedia, Typography, Button, Grid } from "@mui/material";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);

  const removeProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Grid container spacing={3}>
        {products.map((p) => (
          <Grid item xs={12} md={4} key={p.id}>
            <Card>
              <CardMedia
                component="img"
                height="200"
                image={p.image}
                sx={{ objectFit: "contain", p: 2 }}
              />

              <CardContent>
                <Typography variant="h6" noWrap>
                  {p.title}
                </Typography>
                <Typography>${p.price}</Typography>
                <Typography>{p.category}</Typography>

                <Button
                  color="error"
                  onClick={() => removeProduct(p.id)}
                >
                  Delete
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Products;
