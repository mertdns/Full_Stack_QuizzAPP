using Microsoft.EntityFrameworkCore;
using QuizzAppBackend.Entites.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuizzAppBackend.DataAccess.Context
{
    public class QuizzAppContext : DbContext
    {
        public QuizzAppContext(DbContextOptions<QuizzAppContext> options) : base(options)
        {
        }

        public DbSet<Question> Questions { get; set; }
        public DbSet<Option> Options { get; set; }
    }
}
