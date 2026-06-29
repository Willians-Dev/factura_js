using FacturaApi.Models;
using Microsoft.EntityFrameworkCore;

namespace FacturaApi.Data;

public class FacturaDbContext : DbContext
{
    public FacturaDbContext(DbContextOptions<FacturaDbContext> options)
        : base(options)
    {
    }

    public DbSet<Factura> Facturas => Set<Factura>();
    public DbSet<FacturaDetalle> FacturaDetalles => Set<FacturaDetalle>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Factura>(entity =>
        {
            entity.ToTable("facturas");
            entity.HasKey(x => x.Id);

            entity.Property(x => x.NumeroFactura).HasMaxLength(20).IsRequired();
            entity.Property(x => x.ClienteNombre).HasMaxLength(150).IsRequired();
            entity.Property(x => x.ClienteIdentificacion).HasMaxLength(20).IsRequired();
            entity.Property(x => x.ClienteDireccion).HasMaxLength(200);

            entity.HasMany(x => x.Detalles)
                  .WithOne(x => x.Factura)
                  .HasForeignKey(x => x.FacturaId)
                  .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<FacturaDetalle>(entity =>
        {
            entity.ToTable("factura_detalles");
            entity.HasKey(x => x.Id);

            entity.Property(x => x.Producto).HasMaxLength(150).IsRequired();
        });
    }
}