// Главная страница

import { Box, Button, Card, CardContent, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import CategoryLinks from '../components/CategoryLinks';
import ProductList from '../components/ProductList';
import ProductListSkeleton from '../components/ProductListSkeleton';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const advantages = [
  {
    title: 'Оригинальная техника',
    text: 'Только проверенная периферия от официальных поставщиков.'
  },
  {
    title: 'Гарантия 12 месяцев',
    text: 'Обменяем или отремонтируем устройство при заводском браке.'
  },
  {
    title: 'Доставка по Москве',
    text: 'Курьер привезёт заказ на следующий день или забирайте сами.'
  },
  {
    title: 'Помощь с выбором',
    text: 'Подскажем, какая мышь, клавиатура или гарнитура подойдут под ваши задачи.'
  }
];

function HomePage() {
  useDocumentTitle('Главная');
  const { products, isLoading } = useProducts();
  const { addToCart } = useShop();
  const popularProducts = products.filter((product) => product.isPopular);

  return (
    <Stack spacing={5}>
      <Box
        component="section"
        sx={{
          display: 'grid',
          alignItems: 'end',
          minHeight: { xs: 320, md: 420 },
          p: { xs: 2, md: 4 },
          borderRadius: 3,
          color: '#ffffff',
          bgcolor: 'primary.dark',
          backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-1280.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <Box sx={{ maxWidth: 560, p: 3, borderRadius: 2, bgcolor: 'rgba(0, 1, 13, 0.6)' }}>
          <Typography variant="h2" component="h1" sx={{ fontWeight: 700, fontSize: { xs: '2.25rem', md: '3.5rem' } }}>
            DeviceHub
          </Typography>
          <Typography sx={{ my: 2, fontSize: '1.1rem' }}>
            Компьютерная периферия и оборудование для игр, стримов и работы
          </Typography>
          <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Button component={Link} to="/catalog" variant="contained" size="large">
              Перейти в каталог
            </Button>
            <Button
              component={Link}
              to="/order"
              variant="contained"
              size="large"
              sx={{ bgcolor: '#ffffff', color: 'primary.main', '&:hover': { bgcolor: '#ebe5df' } }}
            >
              Оставить заявку
            </Button>
          </Stack>
        </Box>
      </Box>

      <Box component="section" aria-labelledby="categories-title">
        <Typography id="categories-title" variant="h5" component="h2" gutterBottom>
          Категории
        </Typography>
        <CategoryLinks />
      </Box>

      <Box component="section" aria-labelledby="advantages-title">
        <Typography id="advantages-title" variant="h5" component="h2" gutterBottom>
          Преимущества DeviceHub
        </Typography>
        <Box
          component="ul"
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 2,
            m: 0,
            p: 0,
            listStyle: 'none'
          }}
        >
          {advantages.map((item) => (
            <Card component="li" key={item.title} elevation={0}>
              <CardContent>
                <Typography variant="h6" component="h3" gutterBottom>
                  {item.title}
                </Typography>
                <Typography color="text.secondary">{item.text}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      <Box component="section" aria-labelledby="popular-title">
        <Typography id="popular-title" variant="h5" component="h2" gutterBottom>
          Популярные товары
        </Typography>
        {isLoading ? (
          <ProductListSkeleton count={3} />
        ) : (
          <ProductList products={popularProducts} onAddToCart={addToCart} />
        )}
      </Box>
    </Stack>
  );
}

export default HomePage;
