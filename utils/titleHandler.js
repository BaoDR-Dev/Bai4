module.exports = {
    ConvertTitleToSlug: function (title) {
        if (!title) return "";
        let result = title.toLowerCase();
        
        // Loại bỏ dấu tiếng Việt (tùy chọn nhưng nên có để slug đẹp)
        result = result.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        
        // Thay thế ký tự đặc biệt bằng khoảng trắng, sau đó thay khoảng trắng bằng '-'
        result = result.replace(/[^\w\s-]/g, '') // Xóa ký tự đặc biệt
                       .trim()
                       .replace(/\s+/g, '-');   // Thay khoảng trắng thành gạch ngang
        
        return result;
    }
}