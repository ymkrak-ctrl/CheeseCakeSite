using CheeseCakeSite.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CheeseCakeSite.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private string _connectionString;
        public OrdersController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }
        [HttpPost]
        [Route("addorder")]
        public IActionResult AddOrder(Order order)
        {
            var repo = new OrderRepository(_connectionString);
            repo.AddOrder(order);
            return Ok(order);
        }

        [HttpGet]
        [Route("getorders")]
        public List<Order> GetOrders()
        {
            var repo = new OrderRepository(_connectionString);
            return repo.GetOrders();
        }

        [HttpGet]
        [Route("getorderbyid")]
        public Order GetOrderById(int id)
        {
            var repo = new OrderRepository(_connectionString);
            return repo.GetOrderById(id);
        }
    }
}

