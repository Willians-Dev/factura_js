namespace FacturaApi.Models;

public class FacturaDetalle
{
    public int Id { get; set; }

    public int FacturaId { get; set; }

    public Factura? Factura { get; set; }

    public string Producto { get; set; } = string.Empty;

    public int Cantidad { get; set; }

    public decimal PrecioUnitario { get; set; }

    public decimal Subtotal { get; set; }
}