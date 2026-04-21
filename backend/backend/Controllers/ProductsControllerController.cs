using backend.Data;
using backend.DTOs;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProductsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
        {
            return await _context.Products.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Product>> GetProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound(new { message = $"Producto con ID {id} no encontrado" });
            }

            return product;
        }

        [HttpPost]
        public async Task<ActionResult<Product>> CreateProduct(ProductCreateDto productDto)
        {
            var existingProduct = await _context.Products
                .FirstOrDefaultAsync(p => p.Sku == productDto.Sku);

            if (existingProduct != null)
            {
                return BadRequest(new { message = $"Ya existe un producto con el SKU '{productDto.Sku}'" });
            }

            var product = new Product
            {
                Nombre = productDto.Nombre,
                Sku = productDto.Sku,
                Precio = productDto.Precio,
                Stock = productDto.Stock,
                Categoria = productDto.Categoria
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetProduct), new { id = product.Id }, product);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProduct(int id, ProductUpdateDto productDto)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound(new { message = $"Producto con ID {id} no encontrado" });
            }

            var existingProduct = await _context.Products
                .FirstOrDefaultAsync(p => p.Sku == productDto.Sku && p.Id != id);

            if (existingProduct != null)
            {
                return BadRequest(new { message = $"Ya existe un producto con el SKU '{productDto.Sku}'" });
            }

            product.Nombre = productDto.Nombre;
            product.Sku = productDto.Sku;
            product.Precio = productDto.Precio;
            product.Stock = productDto.Stock;
            product.Categoria = productDto.Categoria;

            await _context.SaveChangesAsync();

            return Ok(product);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound(new { message = $"Producto con ID {id} no encontrado" });
            }

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
