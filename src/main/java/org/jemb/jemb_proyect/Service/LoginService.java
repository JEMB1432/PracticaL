package org.jemb.jemb_proyect.Service;

import org.jemb.jemb_proyect.DTOs.UserLogin;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

@Service
public class LoginService {
    public ResponseEntity login(@RequestBody UserLogin dataLogin) {
        if (dataLogin.getUsername().isEmpty() || dataLogin.getPassword().isEmpty()) {
            return new ResponseEntity<>("Llene los campos correctamente", HttpStatus.BAD_REQUEST);
        }else {
            return new ResponseEntity<>(dataLogin, HttpStatus.OK);
        }
    }
}
