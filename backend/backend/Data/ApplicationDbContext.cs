using backend.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Reflection.Emit;

namespace backend.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Product> Products { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Product>()
                .HasIndex(p => p.Sku)
                .IsUnique();

            modelBuilder.Entity<Product>().HasData(
                new Product { Id = 1, Nombre = "Laptop Dell XPS", Sku = "LAP-001", Precio = 1299.99m, Stock = 10, Categoria = "Electrónica" },
                new Product { Id = 2, Nombre = "Mouse Logitech", Sku = "MOU-002", Precio = 29.99m, Stock = 50, Categoria = "Periféricos" },
                new Product { Id = 3, Nombre = "Teclado Mecánico", Sku = "TEC-003", Precio = 89.99m, Stock = 30, Categoria = "Periféricos" },
                new Product { Id = 4, Nombre = "Monitor 24\"", Sku = "MON-004", Precio = 199.99m, Stock = 15, Categoria = "Electrónica" },
                new Product { Id = 5, Nombre = "SSD 1TB", Sku = "SSD-005", Precio = 109.99m, Stock = 25, Categoria = "Almacenamiento" }
            );
        }
    }
}