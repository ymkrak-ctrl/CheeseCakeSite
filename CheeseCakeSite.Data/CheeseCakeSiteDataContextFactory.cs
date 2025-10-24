using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CheeseCakeSite.Data;

public class CheeseCakeSiteDataContextFactory : IDesignTimeDbContextFactory<CheeseCakeSiteDataContext>
{
    public CheeseCakeSiteDataContext CreateDbContext(string[] args)
    {
        var config = new ConfigurationBuilder()
           .SetBasePath(Path.Combine(Directory.GetCurrentDirectory(), 
           $"..{Path.DirectorySeparatorChar}CheeseCakeSite.Web"))
           .AddJsonFile("appsettings.json")
           .AddJsonFile("appsettings.local.json", optional: true, reloadOnChange: true).Build();

        return new CheeseCakeSiteDataContext(config.GetConnectionString("ConStr"));
    }
}