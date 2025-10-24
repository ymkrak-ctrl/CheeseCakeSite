using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using CheeseCakeSite.Data;

namespace CheeseCakeSite.Data
{
    public class OrderRepository
    {
        private readonly string _connectionString;
        public OrderRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public void AddOrder(Order order)
        {
            using var context = new CheeseCakeSiteDataContext(_connectionString);
            context.Orders.Add(order);
            context.SaveChanges();
        }
        public List<Order> GetOrders()
        {
            using var context = new CheeseCakeSiteDataContext(_connectionString);
            return context.Orders.ToList();
        }
        public Order GetOrderById(int id)
        {
            using var context = new CheeseCakeSiteDataContext(_connectionString);
            return context.Orders.FirstOrDefault(o => o.Id == id);
        }
    }
}
