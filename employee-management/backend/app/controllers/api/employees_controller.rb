class Api::EmployeesController < ApplicationController
    def index
        employees = ActiveRecord::Base.connection.exec_query(
            'SELECT emp_id, "emp_firstName", "emp_middleName", "emp_lastName" FROM public.employees ORDER BY emp_id'
        )
        render json: employees.to_a
    end

    def show
        employee = ActiveRecord::Base.connection.exec_query(
        ActiveRecord::Base.sanitize_sql_array([
            'SELECT * FROM public.employees WHERE emp_id = ?',
            params[:id]
        ])
        )

        render json: employee.first
    end
end