using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuizzAppBackend.DTO.DTOs.Option
{
    public class DTOOption
    {
        public string Label { get; set; }
        public bool IsCorrect { get; set; }
        public int QuestionId { get; set; }
    }
}
 