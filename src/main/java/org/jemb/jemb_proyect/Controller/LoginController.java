package org.jemb.jemb_proyect.Controller;

import org.jemb.jemb_proyect.DTOs.UserLogin;
import org.jemb.jemb_proyect.Service.LoginService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/auth")
public class LoginController {
    @Autowired
    private LoginService loginService;

    @PostMapping("/login")
    public ResponseEntity login(@RequestBody UserLogin dataLogin) {
        return loginService.login(dataLogin);
    }

}
