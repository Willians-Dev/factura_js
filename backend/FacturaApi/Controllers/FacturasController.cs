using FacturaApi.Data;
using FacturaApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FacturaApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FacturasController : ControllerBase
{
    private readonly FacturaDbContext _context;

    public FacturasController(FacturaDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Factura>>> GetFacturas()
    {
        return await _context.Facturas
            .Include(x => x.Detalles)
            .OrderByDescending(x => x.Id)
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Factura>> GetFactura(int id)
    {
        var factura = await _context.Facturas
            .Include(x => x.Detalles)
            .FirstOrDefaultAsync(x => x.Id == id);

        if (factura == null)
            return NotFound();

        return factura;
    }

    [HttpPost]
    public async Task<ActionResult> CrearFactura(Factura factura)
    {
        try
        {
            factura.FechaEmision = DateTime.UtcNow;

            foreach (var detalle in factura.Detalles)
            {
                detalle.Subtotal = detalle.Cantidad * detalle.PrecioUnitario;
            }

            factura.Subtotal = factura.Detalles.Sum(x => x.Subtotal);
            factura.Iva = Math.Round(factura.Subtotal * 0.15m, 2);
            factura.Total = factura.Subtotal + factura.Iva;

            _context.Facturas.Add(factura);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensaje = "Factura guardada correctamente",
                id = factura.Id
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, ex.Message);
        }
    }
}