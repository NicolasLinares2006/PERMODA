import React, { useState, useEffect } from 'react';
import { 
    Container, 
    Typography, 
    TextField, 
    Button, 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions,
    Alert,
    Snackbar,
    Paper,
    Box,
    IconButton
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { productService } from './services/api';

function App() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [formData, setFormData] = useState({
        nombre: '',
        sku: '',
        precio: '',
        stock: '',
        categoria: ''
    });
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    useEffect(() => {
        loadProducts();
    }, []);

    useEffect(() => {
        filterProducts();
    }, [searchTerm, products]);

    const loadProducts = async () => {
        try {
            const response = await productService.getAllProducts();
            setProducts(response.data);
        } catch (error) {
            showMessage('Error al cargar productos', 'error');
        }
    };

    const filterProducts = () => {
        if (!searchTerm.trim()) {
            setFilteredProducts(products);
        } else {
            const filtered = products.filter(product => 
                product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.sku.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredProducts(filtered);
        }
    };

    const showMessage = (message, severity = 'success') => {
        setSnackbar({ open: true, message, severity });
    };

    const handleOpenDialog = (product = null) => {
        if (product) {
            setSelectedProduct(product);
            setFormData({
                nombre: product.nombre,
                sku: product.sku,
                precio: product.precio,
                stock: product.stock,
                categoria: product.categoria
            });
        } else {
            setSelectedProduct(null);
            setFormData({
                nombre: '',
                sku: '',
                precio: '',
                stock: '',
                categoria: ''
            });
        }
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedProduct(null);
    };

    const validateForm = () => {
        if (!formData.nombre.trim()) return 'El nombre es requerido';
        if (!formData.sku.trim()) return 'El SKU es requerido';
        if (formData.precio < 0) return 'El precio debe ser mayor o igual a 0';
        if (formData.stock < 0) return 'El stock debe ser mayor o igual a 0';
        if (!formData.categoria.trim()) return 'La categoría es requerida';
        return null;
    };

    const handleSubmit = async () => {
        const error = validateForm();
        if (error) {
            showMessage(error, 'error');
            return;
        }

        try {
            const productData = {
                ...formData,
                precio: parseFloat(formData.precio),
                stock: parseInt(formData.stock)
            };

            if (selectedProduct) {
                await productService.updateProduct(selectedProduct.id, productData);
                showMessage('Producto actualizado exitosamente');
            } else {
                await productService.createProduct(productData);
                showMessage('Producto creado exitosamente');
            }
            
            await loadProducts();
            handleCloseDialog();
        } catch (error) {
            const message = error.response?.data?.message || 'Error al guardar el producto';
            showMessage(message, 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este producto?')) {
            try {
                await productService.deleteProduct(id);
                showMessage('Producto eliminado exitosamente');
                await loadProducts();
            } catch (error) {
                showMessage('Error al eliminar el producto', 'error');
            }
        }
    };

    const columns = [
        { field: 'id', headerName: 'ID', width: 90 },
        { field: 'nombre', headerName: 'Nombre', width: 200 },
        { field: 'sku', headerName: 'SKU', width: 130 },
        { 
            field: 'precio', 
            headerName: 'Precio', 
            width: 130,
            valueFormatter: (params) => `$${params.value.toFixed(2)}`
        },
        { field: 'stock', headerName: 'Stock', width: 130 },
        { field: 'categoria', headerName: 'Categoría', width: 150 },
        {
            field: 'actions',
            headerName: 'Acciones',
            width: 150,
            renderCell: (params) => (
                <Box>
                    <IconButton 
                        color="primary" 
                        onClick={() => handleOpenDialog(params.row)}
                        size="small"
                    >
                        <EditIcon />
                    </IconButton>
                    <IconButton 
                        color="error" 
                        onClick={() => handleDelete(params.row.id)}
                        size="small"
                    >
                        <DeleteIcon />
                    </IconButton>
                </Box>
            )
        }
    ];

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Paper sx={{ p: 3 }}>
                <Typography variant="h4" gutterBottom>
                    Catálogo de Productos
                </Typography>
                
                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                    <TextField
                        fullWidth
                        label="Buscar por nombre o SKU"
                        variant="outlined"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => handleOpenDialog()}
                        sx={{ whiteSpace: 'nowrap' }}
                    >
                        Nuevo Producto
                    </Button>
                </Box>

                <DataGrid
                    rows={filteredProducts}
                    columns={columns}
                    initialState={{
                        pagination: {
                            paginationModel: { pageSize: 10, page: 0 },
                        },
                    }}
                    pageSizeOptions={[5, 10, 25]}
                    autoHeight
                    disableRowSelectionOnClick
                />
            </Paper>

            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {selectedProduct ? 'Editar Producto' : 'Nuevo Producto'}
                </DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="Nombre *"
                        margin="normal"
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    />
                    <TextField
                        fullWidth
                        label="SKU *"
                        margin="normal"
                        value={formData.sku}
                        onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    />
                    <TextField
                        fullWidth
                        label="Precio *"
                        type="number"
                        margin="normal"
                        value={formData.precio}
                        onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                        inputProps={{ min: 0, step: 0.01 }}
                    />
                    <TextField
                        fullWidth
                        label="Stock *"
                        type="number"
                        margin="normal"
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                        inputProps={{ min: 0 }}
                    />
                    <TextField
                        fullWidth
                        label="Categoría *"
                        margin="normal"
                        value={formData.categoria}
                        onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Cancelar</Button>
                    <Button onClick={handleSubmit} variant="contained">
                        {selectedProduct ? 'Actualizar' : 'Crear'}
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
}

export default App;